export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type DetectionStatus = 'MASK_ON' | 'NO_MASK' | 'UNCERTAIN' | 'NO_FACE';

export interface SmoothedResult {
  status: DetectionStatus;
  confidence: number;
  rawMaskScore: number;
  rawNoMaskScore: number;
  box: BoundingBox;
}

export class PredictionSmoother {
  private windowSize: number;
  private consecutiveRequired: number;
  private history: { maskScore: number; noMaskScore: number }[] = [];
  private candidateStatus: DetectionStatus = 'NO_FACE';
  private candidateCount: number = 0;
  private currentStatus: DetectionStatus = 'NO_FACE';
  private currentBox: BoundingBox | null = null;

  constructor(windowSize: number = 5, consecutiveRequired: number = 3) {
    this.windowSize = windowSize;
    this.consecutiveRequired = consecutiveRequired;
  }

  public reset() {
    this.history = [];
    this.candidateStatus = 'NO_FACE';
    this.candidateCount = 0;
    this.currentStatus = 'NO_FACE';
    this.currentBox = null;
  }

  public smooth(
    rawStatus: DetectionStatus,
    rawMaskScore: number,
    rawNoMaskScore: number,
    targetBox?: BoundingBox,
    lerpFactor: number = 0.35
  ): SmoothedResult {
    // 1. Maintain rolling window for scores
    this.history.push({ maskScore: rawMaskScore, noMaskScore: rawNoMaskScore });
    if (this.history.length > this.windowSize) {
      this.history.shift();
    }

    const avgMask =
      this.history.reduce((acc, curr) => acc + curr.maskScore, 0) / this.history.length;
    const avgNoMask =
      this.history.reduce((acc, curr) => acc + curr.noMaskScore, 0) / this.history.length;

    // 2. Debounce state transitions with consecutive frame counter
    if (rawStatus === this.candidateStatus) {
      this.candidateCount++;
      if (this.candidateCount >= this.consecutiveRequired) {
        this.currentStatus = rawStatus;
      }
    } else {
      this.candidateStatus = rawStatus;
      this.candidateCount = 1;
    }

    // 3. Smooth bounding box with linear interpolation (lerp)
    if (targetBox) {
      if (!this.currentBox) {
        this.currentBox = { ...targetBox };
      } else {
        this.currentBox.x += (targetBox.x - this.currentBox.x) * lerpFactor;
        this.currentBox.y += (targetBox.y - this.currentBox.y) * lerpFactor;
        this.currentBox.width += (targetBox.width - this.currentBox.width) * lerpFactor;
        this.currentBox.height += (targetBox.height - this.currentBox.height) * lerpFactor;
      }
    } else {
      this.currentBox = null;
    }

    const rawConfidence =
      this.currentStatus === 'MASK_ON'
        ? avgMask
        : this.currentStatus === 'NO_MASK'
        ? avgNoMask
        : Math.max(avgMask, avgNoMask);
    const finalConfidence = Math.min(0.99, Math.max(0, rawConfidence));

    return {
      status: this.currentStatus,
      confidence: finalConfidence,
      rawMaskScore: avgMask,
      rawNoMaskScore: avgNoMask,
      box: this.currentBox || { x: 0.2, y: 0.2, width: 0.6, height: 0.6 },
    };
  }
}
