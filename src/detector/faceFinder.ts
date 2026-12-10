import { BoundingBox } from './smoothing';

/**
 * Lightweight face localization helper.
 * Locates the most prominent face area or provides standard normalized portrait box.
 */
export class FaceFinder {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 64;
    this.canvas.height = 64;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
  }

  /**
   * Fast face region estimation using downscaled luminosity & facial aspect heuristics
   */
  public findFace(source: HTMLVideoElement | HTMLImageElement): { found: boolean; box: BoundingBox } {
    const width = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
    const height = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;

    if (!width || !height) {
      return {
        found: true,
        box: { x: 0.25, y: 0.18, width: 0.5, height: 0.62 }
      };
    }

    if (!this.ctx) {
      return {
        found: true,
        box: { x: 0.25, y: 0.18, width: 0.5, height: 0.62 }
      };
    }

    try {
      this.ctx.drawImage(source, 0, 0, 64, 64);
      const imgData = this.ctx.getImageData(0, 0, 64, 64).data;

      // Find center of mass for skin/face tones (warm hue: R > G > B with reasonable luminance)
      let sumX = 0;
      let sumY = 0;
      let matchCount = 0;

      for (let y = 8; y < 56; y++) {
        for (let x = 8; x < 56; x++) {
          const idx = (y * 64 + x) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];

          // Face color tone check
          if (r > 60 && g > 40 && b > 20 && r > b && (r - g) > 5 && Math.abs(r - g) < 120) {
            sumX += x;
            sumY += y;
            matchCount++;
          }
        }
      }

      if (matchCount > 30) {
        const cx = (sumX / matchCount) / 64;
        const cy = (sumY / matchCount) / 64;
        const boxWidth = 0.48;
        const boxHeight = 0.62;

        return {
          found: true,
          box: {
            x: Math.max(0.05, Math.min(0.95 - boxWidth, cx - boxWidth / 2)),
            y: Math.max(0.05, Math.min(0.95 - boxHeight, cy - boxHeight * 0.45)),
            width: boxWidth,
            height: boxHeight
          }
        };
      }
    } catch {
      // Fallback on cross-origin or canvas read errors
    }

    // Default centered face portrait box
    return {
      found: true,
      box: { x: 0.25, y: 0.18, width: 0.5, height: 0.62 }
    };
  }
}
