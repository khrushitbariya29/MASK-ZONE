import { BoundingBox } from './smoothing';

export interface FaceLandmarksNormalized {
  rightEye: [number, number];
  leftEye: [number, number];
  nose: [number, number];
  mouth: [number, number];
  rightEar?: [number, number];
  leftEar?: [number, number];
}

export interface FaceDetectionResult {
  found: boolean;
  faceCount: number;
  box: BoundingBox;
  extraBoxes: BoundingBox[];
  landmarks?: FaceLandmarksNormalized;
  engine: 'BLAZEFACE_NN' | 'YCBCR_HEURISTIC';
}

interface BlazeFacePrediction {
  topLeft: [number, number];
  bottomRight: [number, number];
  landmarks?: number[][];
  probability?: number[] | number;
}

interface BlazeFaceModelLike {
  estimateFaces: (
    input: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement,
    returnTensors?: boolean,
    flipHorizontal?: boolean,
    annotateBoxes?: boolean
  ) => Promise<BlazeFacePrediction[]>;
}

/**
 * Neural + YCbCr Face Localization Engine.
 * Lazy-loads TensorFlow.js BlazeFace dynamically for real 6-point facial landmark tracking,
 * falling back cleanly to adaptive YCbCr skin-tone cluster localization if offline.
 */
export class FaceFinder {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private blazeModel: BlazeFaceModelLike | null = null;
  private loadPromise: Promise<boolean> | null = null;
  private modelReady: boolean = false;
  private modelFailed: boolean = false;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 96;
    this.canvas.height = 96;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
  }

  public isNeuralLoaded(): boolean {
    return this.modelReady;
  }

  /**
   * Dynamically load @tensorflow/tfjs & @tensorflow-models/blazeface once on demand.
   */
  public async ensureNeuralModel(): Promise<boolean> {
    if (this.modelReady && this.blazeModel) return true;
    if (this.modelFailed) return false;
    if (this.loadPromise) return this.loadPromise;

    this.loadPromise = (async () => {
      try {
        const tf = await import('@tensorflow/tfjs');
        try {
          if (tf.getBackend() !== 'webgl') {
            await tf.setBackend('webgl');
          }
        } catch {
          // Falls back automatically to cpu backend
        }
        await tf.ready();
        const blazeface = await import('@tensorflow-models/blazeface');
        this.blazeModel = (await blazeface.load({
          maxFaces: 5,
          scoreThreshold: 0.65,
          iouThreshold: 0.3,
        })) as unknown as BlazeFaceModelLike;
        this.modelReady = true;
        return true;
      } catch (err) {
        console.warn('[FaceFinder] BlazeFace weights failed to load; using YCbCr heuristic:', err);
        this.modelFailed = true;
        return false;
      } finally {
        this.loadPromise = null;
      }
    })();

    return this.loadPromise;
  }

  private clampBox(x: number, y: number, w: number, h: number): BoundingBox {
    const cx = Math.max(0.01, Math.min(0.95, x));
    const cy = Math.max(0.01, Math.min(0.95, y));
    return {
      x: cx,
      y: cy,
      width: Math.max(0.06, Math.min(0.98 - cx, w)),
      height: Math.max(0.06, Math.min(0.98 - cy, h)),
    };
  }

  /**
   * Neural + Heuristic async detection (recommended for live camera & uploads).
   */
  public async detectFaces(source: HTMLVideoElement | HTMLImageElement): Promise<FaceDetectionResult> {
    const width = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
    const height = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;

    if (!width || !height) {
      return {
        found: false,
        faceCount: 0,
        box: { x: 0.25, y: 0.16, width: 0.5, height: 0.65 },
        extraBoxes: [],
        engine: 'YCBCR_HEURISTIC',
      };
    }

    if (this.modelReady && this.blazeModel) {
      try {
        const predictions = await this.blazeModel.estimateFaces(source, false, false, true);
        if (!predictions || predictions.length === 0) {
          return {
            found: false,
            faceCount: 0,
            box: { x: 0.25, y: 0.16, width: 0.5, height: 0.65 },
            extraBoxes: [],
            engine: 'BLAZEFACE_NN',
          };
        }

        // Convert to normalized boxes and sort largest primary face first
        const normalized = predictions
          .map((pred) => {
            const [x1, y1] = pred.topLeft;
            const [x2, y2] = pred.bottomRight;
            // Expand slightly vertically to comfortably frame chin & forehead
            const rawW = (x2 - x1) / width;
            const rawH = (y2 - y1) / height;
            const padX = rawW * 0.08;
            const padTop = rawH * 0.14;
            const padBottom = rawH * 0.08;
            const box = this.clampBox(
              x1 / width - padX,
              y1 / height - padTop,
              rawW + padX * 2,
              rawH + padTop + padBottom
            );

            let landmarks: FaceLandmarksNormalized | undefined;
            if (pred.landmarks && pred.landmarks.length >= 4) {
              const pts = pred.landmarks;
              landmarks = {
                rightEye: [pts[0][0] / width, pts[0][1] / height],
                leftEye: [pts[1][0] / width, pts[1][1] / height],
                nose: [pts[2][0] / width, pts[2][1] / height],
                mouth: [pts[3][0] / width, pts[3][1] / height],
                rightEar: pts[4] ? [pts[4][0] / width, pts[4][1] / height] : undefined,
                leftEar: pts[5] ? [pts[5][0] / width, pts[5][1] / height] : undefined,
              };
            }

            return { box, landmarks, area: box.width * box.height };
          })
          .sort((a, b) => b.area - a.area);

        return {
          found: true,
          faceCount: normalized.length,
          box: normalized[0].box,
          extraBoxes: normalized.slice(1).map((n) => n.box),
          landmarks: normalized[0].landmarks,
          engine: 'BLAZEFACE_NN',
        };
      } catch (err) {
        console.warn('[FaceFinder] BlazeFace estimate error, falling back:', err);
      }
    }

    return this.findFace(source);
  }

  /**
   * Synchronous YCbCr Chrominance & Skin Cluster Fallback.
   * Rejects empty walls/dark screens cleanly instead of faking faces.
   */
  public findFace(source: HTMLVideoElement | HTMLImageElement): FaceDetectionResult {
    const width = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
    const height = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;

    if (!width || !height || !this.ctx) {
      return {
        found: false,
        faceCount: 0,
        box: { x: 0.25, y: 0.16, width: 0.5, height: 0.65 },
        extraBoxes: [],
        engine: 'YCBCR_HEURISTIC',
      };
    }

    try {
      const S = 96;
      this.ctx.drawImage(source, 0, 0, S, S);
      const imgData = this.ctx.getImageData(0, 0, S, S).data;

      let minX = S;
      let maxX = 0;
      let minY = S;
      let maxY = 0;
      let sumX = 0;
      let sumY = 0;
      let skinPixels = 0;

      // YCbCr skin detection range works across diverse skin tones
      for (let y = 6; y < S - 6; y++) {
        for (let x = 6; x < S - 6; x++) {
          const idx = (y * S + x) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];

          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
          const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;

          if (lum > 35 && cb >= 77 && cb <= 127 && cr >= 133 && cr <= 176) {
            sumX += x;
            sumY += y;
            skinPixels++;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      // Require real skin cluster (>= 140 pixels in 96x96 = ~1.5%)
      if (skinPixels >= 140) {
        const cx = sumX / skinPixels / S;
        const cy = sumY / skinPixels / S;
        const spanW = Math.max(0.24, Math.min(0.68, ((maxX - minX) / S) * 1.15));
        const spanH = Math.max(0.32, Math.min(0.78, spanW * 1.32));

        const box = this.clampBox(cx - spanW / 2, cy - spanH * 0.42, spanW, spanH);
        return {
          found: true,
          faceCount: 1,
          box,
          extraBoxes: [],
          engine: 'YCBCR_HEURISTIC',
        };
      }
    } catch {
      // Cross-origin fallback
    }

    return {
      found: false,
      faceCount: 0,
      box: { x: 0.25, y: 0.16, width: 0.5, height: 0.65 },
      extraBoxes: [],
      engine: 'YCBCR_HEURISTIC',
    };
  }
}
