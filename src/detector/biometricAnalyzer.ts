import { BoundingBox } from './smoothing';
import { FaceDetectionResult } from './faceFinder';

export interface BiometricTelemetry {
  faceFound: boolean;
  faceCount: number;
  faceBox: BoundingBox;
  extraBoxes: BoundingBox[];
  cheekLeftBox: BoundingBox;
  cheekRightBox: BoundingBox;
  airwayBox: BoundingBox;
  noseBox: BoundingBox;
  engineUsed: 'BLAZEFACE_NN' | 'YCBCR_HEURISTIC';

  // Real-time metrics
  maskOcclusionScore: number;     // 0.0 to 1.0 (likelihood lower face is covered)
  chromaticDisparity: number;     // 0.0 to 1.0 (difference from cheek skin baseline)
  lowerFaceSkinRatio: number;     // 0.0 to 1.0 (percentage of bare skin in lower face)
  lipPresenceScore: number;       // 0.0 to 1.0 (oral vermilion redness detected)
  lightingQuality: 'OPTIMAL' | 'LOW_LIGHT' | 'OVEREXPOSED';
  lightingScore: number;          // 0 to 100
  faceAlignment: 'OPTIMAL' | 'TOO_CLOSE' | 'TOO_FAR' | 'OFF_CENTER';
  alignmentScore: number;         // 0 to 100
  maskTypeEstimate: 'SURGICAL_BLUE' | 'WHITE_N95' | 'DARK_FABRIC' | 'COLOR_FABRIC' | 'NONE';
  coverageRating: 'FULL_COVERAGE' | 'PARTIAL_OR_EXPOSED' | 'NO_MASK';
  decisionReason: string;
}

/**
 * Landmark-Anchored Biometric Mask Analyzer.
 * Anchors skin-baseline sampling directly on BlazeFace cheek coordinates and
 * separates nasal-bridge vs mouth/chin occlusion to catch both full masks & improper nose-exposed masks.
 */
export class BiometricAnalyzer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private readonly SAMPLE_SIZE = 160;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.SAMPLE_SIZE;
    this.canvas.height = this.SAMPLE_SIZE;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
  }

  private clampBox(box: BoundingBox): BoundingBox {
    const x = Math.max(0.01, Math.min(0.95, box.x));
    const y = Math.max(0.01, Math.min(0.95, box.y));
    return {
      x,
      y,
      width: Math.max(0.04, Math.min(0.98 - x, box.width)),
      height: Math.max(0.04, Math.min(0.98 - y, box.height)),
    };
  }

  public analyzeFrame(
    source: HTMLVideoElement | HTMLImageElement,
    faceResult?: FaceDetectionResult
  ): BiometricTelemetry {
    const width = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
    const height = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;

    const faceFound = faceResult ? faceResult.found : true;
    const faceCount = faceResult ? faceResult.faceCount : 1;
    const faceBox = faceResult?.box || { x: 0.24, y: 0.14, width: 0.52, height: 0.70 };
    const extraBoxes = faceResult?.extraBoxes || [];
    const engineUsed = faceResult?.engine || 'YCBCR_HEURISTIC';
    const lm = faceResult?.landmarks;

    // Anchor left/right cheeks cleanly below eye landmarks (or faceBox upper-mid cheeks)
    let cheekLeftBox: BoundingBox;
    let cheekRightBox: BoundingBox;
    let noseBox: BoundingBox;
    let airwayBox: BoundingBox;

    if (lm) {
      const eyeDist = Math.max(0.08, Math.hypot(lm.leftEye[0] - lm.rightEye[0], lm.leftEye[1] - lm.rightEye[1]));
      const cheekW = eyeDist * 0.34;
      const cheekH = eyeDist * 0.26;

      // In sensor coordinates, rightEye is at smaller X than leftEye for facing camera
      cheekRightBox = this.clampBox({
        x: lm.rightEye[0] - cheekW * 0.55,
        y: lm.rightEye[1] + eyeDist * 0.28,
        width: cheekW,
        height: cheekH,
      });
      cheekLeftBox = this.clampBox({
        x: lm.leftEye[0] - cheekW * 0.45,
        y: lm.leftEye[1] + eyeDist * 0.28,
        width: cheekW,
        height: cheekH,
      });

      // Nose bridge zone (detects improper chin-only mask!)
      noseBox = this.clampBox({
        x: lm.nose[0] - eyeDist * 0.28,
        y: lm.nose[1] - eyeDist * 0.18,
        width: eyeDist * 0.56,
        height: eyeDist * 0.34,
      });

      // Lower Airway ROI (from nose tip down across mouth to chin bottom)
      const awTop = Math.min(lm.nose[1] - eyeDist * 0.08, lm.mouth[1] - eyeDist * 0.32);
      const awBottom = Math.min(faceBox.y + faceBox.height * 0.94, lm.mouth[1] + eyeDist * 0.52);
      airwayBox = this.clampBox({
        x: lm.mouth[0] - eyeDist * 0.55,
        y: awTop,
        width: eyeDist * 1.1,
        height: Math.max(0.10, awBottom - awTop),
      });
    } else {
      cheekLeftBox = this.clampBox({
        x: faceBox.x + faceBox.width * 0.16,
        y: faceBox.y + faceBox.height * 0.36,
        width: faceBox.width * 0.20,
        height: faceBox.height * 0.15,
      });
      cheekRightBox = this.clampBox({
        x: faceBox.x + faceBox.width * 0.64,
        y: faceBox.y + faceBox.height * 0.36,
        width: faceBox.width * 0.20,
        height: faceBox.height * 0.15,
      });
      noseBox = this.clampBox({
        x: faceBox.x + faceBox.width * 0.34,
        y: faceBox.y + faceBox.height * 0.44,
        width: faceBox.width * 0.32,
        height: faceBox.height * 0.16,
      });
      airwayBox = this.clampBox({
        x: faceBox.x + faceBox.width * 0.18,
        y: faceBox.y + faceBox.height * 0.52,
        width: faceBox.width * 0.64,
        height: faceBox.height * 0.40,
      });
    }

    // Spatial Alignment Evaluation
    const centerX = faceBox.x + faceBox.width / 2;
    let faceAlignment: 'OPTIMAL' | 'TOO_CLOSE' | 'TOO_FAR' | 'OFF_CENTER' = 'OPTIMAL';
    let alignmentScore = 92;
    if (!faceFound) {
      alignmentScore = 0;
    } else if (faceBox.width > 0.76) {
      faceAlignment = 'TOO_CLOSE';
      alignmentScore = 62;
    } else if (faceBox.width < 0.16) {
      faceAlignment = 'TOO_FAR';
      alignmentScore = 58;
    } else if (centerX < 0.20 || centerX > 0.80) {
      faceAlignment = 'OFF_CENTER';
      alignmentScore = 68;
    }

    const emptyTelemetry: BiometricTelemetry = {
      faceFound: false,
      faceCount: 0,
      faceBox,
      extraBoxes,
      cheekLeftBox,
      cheekRightBox,
      airwayBox,
      noseBox,
      engineUsed,
      maskOcclusionScore: 0.0,
      chromaticDisparity: 0.0,
      lowerFaceSkinRatio: 0.0,
      lipPresenceScore: 0.0,
      lightingQuality: 'OPTIMAL',
      lightingScore: 80,
      faceAlignment,
      alignmentScore,
      maskTypeEstimate: 'NONE',
      coverageRating: 'NO_MASK',
      decisionReason: 'No face detected inside camera frame',
    };

    if (!faceFound || !width || !height || !this.ctx) {
      return emptyTelemetry;
    }

    try {
      this.ctx.drawImage(source, 0, 0, this.SAMPLE_SIZE, this.SAMPLE_SIZE);
      const imgData = this.ctx.getImageData(0, 0, this.SAMPLE_SIZE, this.SAMPLE_SIZE).data;

      // Scene lighting evaluation
      let totalLuma = 0;
      let nonZeroCount = 0;
      for (let i = 0; i < imgData.length; i += 16) {
        const luma = 0.299 * imgData[i] + 0.587 * imgData[i + 1] + 0.114 * imgData[i + 2];
        totalLuma += luma;
        if (luma > 8) nonZeroCount++;
      }

      if (nonZeroCount < 80) {
        return {
          ...emptyTelemetry,
          lightingQuality: 'LOW_LIGHT',
          lightingScore: 10,
          decisionReason: 'Camera feed dark or lens covered',
        };
      }

      const avgLuma = totalLuma / (imgData.length / 16);
      let lightingQuality: 'OPTIMAL' | 'LOW_LIGHT' | 'OVEREXPOSED' = 'OPTIMAL';
      let lightingScore = 90;
      if (avgLuma < 42) {
        lightingQuality = 'LOW_LIGHT';
        lightingScore = 45;
      } else if (avgLuma > 218) {
        lightingQuality = 'OVEREXPOSED';
        lightingScore = 52;
      }

      // Helper to sample YCbCr & RGB statistics in any normalized ROI box
      const sampleZone = (box: BoundingBox, filterSkinOnly: boolean) => {
        const x0 = Math.floor(box.x * this.SAMPLE_SIZE);
        const y0 = Math.floor(box.y * this.SAMPLE_SIZE);
        const x1 = Math.floor((box.x + box.width) * this.SAMPLE_SIZE);
        const y1 = Math.floor((box.y + box.height) * this.SAMPLE_SIZE);

        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let sumCb = 0;
        let sumCr = 0;
        let count = 0;

        for (let y = y0; y < y1; y++) {
          for (let x = x0; x < x1; x++) {
            if (x >= 0 && x < this.SAMPLE_SIZE && y >= 0 && y < this.SAMPLE_SIZE) {
              const idx = (y * this.SAMPLE_SIZE + x) * 4;
              const r = imgData[idx];
              const g = imgData[idx + 1];
              const b = imgData[idx + 2];
              const luma = 0.299 * r + 0.587 * g + 0.114 * b;
              const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
              const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;

              if (!filterSkinOnly || (luma > 32 && cb >= 75 && cb <= 130 && cr >= 131 && cr <= 178)) {
                sumR += r;
                sumG += g;
                sumB += b;
                sumCb += cb;
                sumCr += cr;
                count++;
              }
            }
          }
        }
        return { sumR, sumG, sumB, sumCb, sumCr, count };
      };

      // 1. Calibrate user's exact exposed cheek skin reference
      let left = sampleZone(cheekLeftBox, true);
      let right = sampleZone(cheekRightBox, true);
      let totalCheekCount = left.count + right.count;

      if (totalCheekCount < 8) {
        // Retry without strict skin filter (for ultra-low light / unusual color casts)
        left = sampleZone(cheekLeftBox, false);
        right = sampleZone(cheekRightBox, false);
        totalCheekCount = left.count + right.count;
      }

      const avgCheekR = totalCheekCount > 0 ? (left.sumR + right.sumR) / totalCheekCount : 172;
      const avgCheekG = totalCheekCount > 0 ? (left.sumG + right.sumG) / totalCheekCount : 132;
      const avgCheekB = totalCheekCount > 0 ? (left.sumB + right.sumB) / totalCheekCount : 104;
      const avgCheekCb = totalCheekCount > 0 ? (left.sumCb + right.sumCb) / totalCheekCount : 112;
      const avgCheekCr = totalCheekCount > 0 ? (left.sumCr + right.sumCr) / totalCheekCount : 152;

      const cheekSum = avgCheekR + avgCheekG + avgCheekB || 1;
      const normCheekR = avgCheekR / cheekSum;
      const normCheekG = avgCheekG / cheekSum;
      const normCheekB = avgCheekB / cheekSum;
      const cheekLuma = 0.299 * avgCheekR + 0.587 * avgCheekG + 0.114 * avgCheekB;

      // 2. Analyze Airway ROI (from nose tip through chin)
      const awX0 = Math.floor(airwayBox.x * this.SAMPLE_SIZE);
      const awY0 = Math.floor(airwayBox.y * this.SAMPLE_SIZE);
      const awX1 = Math.floor((airwayBox.x + airwayBox.width) * this.SAMPLE_SIZE);
      const awY1 = Math.floor((airwayBox.y + airwayBox.height) * this.SAMPLE_SIZE);

      let awR = 0, awG = 0, awB = 0, awCb = 0, awCr = 0, awCount = 0;
      let skinMatchCount = 0;
      let lipRedCount = 0;
      let blueCount = 0;
      let whiteCount = 0;
      let darkCount = 0;

      for (let y = awY0; y < awY1; y++) {
        for (let x = awX0; x < awX1; x++) {
          if (x >= 0 && x < this.SAMPLE_SIZE && y >= 0 && y < this.SAMPLE_SIZE) {
            const idx = (y * this.SAMPLE_SIZE + x) * 4;
            const r = imgData[idx];
            const g = imgData[idx + 1];
            const b = imgData[idx + 2];
            const luma = 0.299 * r + 0.587 * g + 0.114 * b;
            const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
            const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;

            awR += r;
            awG += g;
            awB += b;
            awCb += cb;
            awCr += cr;
            awCount++;

            // Distance to user's own calibrated cheek tone (Chromatic + YCbCr)
            const s = r + g + b || 1;
            const rgbDist = Math.hypot(
              r / s - normCheekR,
              g / s - normCheekG,
              b / s - normCheekB
            );
            const ycbcrDist = Math.hypot(cb - avgCheekCb, cr - avgCheekCr);

            if ((rgbDist < 0.08 || ycbcrDist < 14) && Math.abs(luma - cheekLuma) < 60 && cr >= 129) {
              skinMatchCount++;
            }

            // Lip vermilion contrast relative to user's cheek baseline
            if (r > 70 && r - g > 20 && r - b > 24 && r > g * 1.15 && cr > avgCheekCr + 4) {
              lipRedCount++;
            }

            // 3-Ply surgical blue / cyan signature
            if (b > r + 8 || (g > r + 8 && b > r - 4 && cb > 124)) {
              blueCount++;
            }

            // White/light-grey N95 or medical respirator (bright neutral low-chroma fabric)
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            if (luma > Math.max(130, cheekLuma * 0.98) && maxC - minC < 24 && cr < 134) {
              whiteCount++;
            }

            // Black / dark fabric mask signature
            if (luma < Math.max(58, cheekLuma * 0.54) && cheekLuma > 68) {
              darkCount++;
            }
          }
        }
      }

      // 3. Check Upper Nose Bridge specifically for "Improper / Chin-Only" mask detection
      const noseStats = sampleZone(noseBox, false);
      const noseSkin = sampleZone(noseBox, true);
      const noseSkinRatio = noseStats.count > 0 ? noseSkin.count / noseStats.count : 0;

      const totalAirway = Math.max(1, awCount);
      const avgAwR = awR / totalAirway;
      const avgAwG = awG / totalAirway;
      const avgAwB = awB / totalAirway;
      const avgAwCb = awCb / totalAirway;
      const avgAwCr = awCr / totalAirway;
      const sumAw = avgAwR + avgAwG + avgAwB || 1;

      const rgbDisparity = Math.hypot(
        avgAwR / sumAw - normCheekR,
        avgAwG / sumAw - normCheekG,
        avgAwB / sumAw - normCheekB
      );
      const ycbcrDisparity = Math.hypot(avgAwCb - avgCheekCb, avgAwCr - avgCheekCr) / 45;
      const chromaticDisparity = Math.min(1.0, Math.max(rgbDisparity * 4.2, ycbcrDisparity));

      const lowerFaceSkinRatio = skinMatchCount / totalAirway;
      const lipRatio = lipRedCount / totalAirway;
      const blueRatio = blueCount / totalAirway;
      const whiteRatio = whiteCount / totalAirway;
      const darkRatio = darkCount / totalAirway;

      // 4. Material Classification
      let maskTypeEstimate: 'SURGICAL_BLUE' | 'WHITE_N95' | 'DARK_FABRIC' | 'COLOR_FABRIC' | 'NONE' = 'NONE';
      if (blueRatio > 0.16) {
        maskTypeEstimate = 'SURGICAL_BLUE';
      } else if (whiteRatio > 0.24) {
        maskTypeEstimate = 'WHITE_N95';
      } else if (darkRatio > 0.26) {
        maskTypeEstimate = 'DARK_FABRIC';
      } else if (chromaticDisparity > 0.26 && lowerFaceSkinRatio < 0.36) {
        maskTypeEstimate = 'COLOR_FABRIC';
      }

      // 5. High-Precision Decision Scoring
      let maskOcclusionScore = 0.08;
      let coverageRating: 'FULL_COVERAGE' | 'PARTIAL_OR_EXPOSED' | 'NO_MASK' = 'NO_MASK';
      let decisionReason = 'Exposed lower airway · Bare skin confirmed';

      const strongBarrier =
        maskTypeEstimate !== 'NONE' || (lowerFaceSkinRatio < 0.30 && lipRatio < 0.015);

      // Improper mask check: chin/mouth occluded, but nasal bridge still mostly bare skin
      if (strongBarrier && lm && noseSkinRatio >= 0.62 && lowerFaceSkinRatio < 0.42) {
        maskOcclusionScore = 0.56;
        coverageRating = 'PARTIAL_OR_EXPOSED';
        decisionReason = 'Improper coverage · Pull mask fully over nose bridge';
      } else if (maskTypeEstimate === 'SURGICAL_BLUE') {
        maskOcclusionScore = Math.min(0.99, Math.max(0.91, 0.78 + blueRatio * 0.35));
        coverageRating = 'FULL_COVERAGE';
        decisionReason = '3-Ply Surgical Blue mask verified';
      } else if (maskTypeEstimate === 'WHITE_N95') {
        maskOcclusionScore = Math.min(0.99, Math.max(0.90, 0.75 + whiteRatio * 0.35));
        coverageRating = 'FULL_COVERAGE';
        decisionReason = 'White N95 / medical mask verified';
      } else if (maskTypeEstimate === 'DARK_FABRIC') {
        maskOcclusionScore = Math.min(0.98, Math.max(0.90, 0.76 + darkRatio * 0.35));
        coverageRating = 'FULL_COVERAGE';
        decisionReason = 'Dark cloth / fabric mask verified';
      } else if (maskTypeEstimate === 'COLOR_FABRIC') {
        maskOcclusionScore = Math.min(0.96, 0.78 + chromaticDisparity * 0.22);
        coverageRating = 'FULL_COVERAGE';
        decisionReason = 'Protective patterned / colored mask verified';
      } else if (lowerFaceSkinRatio < 0.28 && lipRatio < 0.015) {
        maskOcclusionScore = 0.87;
        coverageRating = 'FULL_COVERAGE';
        decisionReason = 'Lower airway occluded by protective barrier';
      } else if (lipRatio >= 0.024 || lowerFaceSkinRatio >= 0.46) {
        maskOcclusionScore = Math.max(0.03, 0.14 - lipRatio * 1.4);
        coverageRating = 'NO_MASK';
        decisionReason = 'Exposed airway · Lips and bare lower face detected';
      } else {
        maskOcclusionScore = (1 - lowerFaceSkinRatio) * 0.55 + chromaticDisparity * 0.45;
        if (lipRatio > 0.012) maskOcclusionScore -= 0.26;
        maskOcclusionScore = Math.max(0.05, Math.min(0.95, maskOcclusionScore));
        coverageRating =
          maskOcclusionScore >= 0.68
            ? 'FULL_COVERAGE'
            : maskOcclusionScore >= 0.42
            ? 'PARTIAL_OR_EXPOSED'
            : 'NO_MASK';
        decisionReason =
          coverageRating === 'FULL_COVERAGE'
            ? 'Lower face barrier detected'
            : coverageRating === 'PARTIAL_OR_EXPOSED'
            ? 'Uncertain / partial lower-face coverage'
            : 'Exposed lower face detected';
      }

      return {
        faceFound: true,
        faceCount,
        faceBox,
        extraBoxes,
        cheekLeftBox,
        cheekRightBox,
        airwayBox,
        noseBox,
        engineUsed,
        maskOcclusionScore,
        chromaticDisparity,
        lowerFaceSkinRatio,
        lipPresenceScore: Math.min(1.0, lipRatio * 10),
        lightingQuality,
        lightingScore,
        faceAlignment,
        alignmentScore,
        maskTypeEstimate,
        coverageRating,
        decisionReason,
      };
    } catch {
      return emptyTelemetry;
    }
  }
}
