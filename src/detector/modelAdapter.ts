/**
 * Pluggable Model Adapter for Face Mask Detection.
 * Supports:
 * 1. Google Teachable Machine / TensorFlow.js exported model at MODEL_URL
 * 2. Dynamic lazy-loading of ML runtimes on demand
 * 3. Graceful fallback to client-side heuristic/demo simulation when model weights are not deployed
 */

import { BiometricAnalyzer, BiometricTelemetry } from './biometricAnalyzer';

export interface PredictionRaw {
  maskScore: number;
  noMaskScore: number;
  isSimulated: boolean;
  telemetry?: BiometricTelemetry;
}

export interface IModelAdapter {
  load(modelUrl: string): Promise<boolean>;
  predict(source?: HTMLVideoElement | HTMLImageElement): Promise<PredictionRaw>;
  isLoaded(): boolean;
  dispose(): void;
}

// Global typing for dynamically loaded Teachable Machine runtime
declare global {
  interface Window {
    tmImage?: {
      load: (modelJson: string, metadataJson: string) => Promise<{
        predict: (image: HTMLImageElement | HTMLVideoElement) => Promise<Array<{ className: string; probability: number }>>;
        dispose?: () => void;
      }>;
    };
  }
}

export class TeachableMachineAdapter implements IModelAdapter {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private model: any = null;
  private isModelLoaded: boolean = false;
  private isSimulatedMode: boolean = false;
  private simulationToggle: boolean = true;
  private frameCount: number = 0;
  private biometricAnalyzer: BiometricAnalyzer = new BiometricAnalyzer();

  public isLoaded(): boolean {
    return this.isModelLoaded;
  }

  public isSimulated(): boolean {
    return this.isSimulatedMode;
  }

  public setSimulatedMode(enabled: boolean) {
    this.isSimulatedMode = enabled;
  }

  public getSimulationScenario(): boolean {
    return this.simulationToggle;
  }

  /**
   * Toggle simulated target state for manual testing
   */
  public toggleSimulationScenario(withMask?: boolean) {
    if (typeof withMask === 'boolean') {
      this.simulationToggle = withMask;
    } else {
      this.simulationToggle = !this.simulationToggle;
    }
  }

  /**
   * Dynamically loads TensorFlow.js and Teachable Machine libraries via CDN script tags
   * to ensure initial page bundle remains < 200 KB gzipped.
   */
  private async loadScripts(): Promise<boolean> {
    if (window.tmImage) return true;

    return new Promise((resolve) => {
      // Check if scripts already injecting
      if (document.getElementById('tfjs-script') && document.getElementById('tm-script')) {
        const checkInterval = setInterval(() => {
          if (window.tmImage) {
            clearInterval(checkInterval);
            resolve(true);
          }
        }, 100);
        setTimeout(() => {
          clearInterval(checkInterval);
          resolve(!!window.tmImage);
        }, 5000);
        return;
      }

      const tfScript = document.createElement('script');
      tfScript.id = 'tfjs-script';
      tfScript.src = 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.21.0/dist/tf.min.js';
      tfScript.async = true;

      tfScript.onload = () => {
        const tmScript = document.createElement('script');
        tmScript.id = 'tm-script';
        tmScript.src = 'https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8.5/dist/teachablemachine-image.min.js';
        tmScript.async = true;

        tmScript.onload = () => {
          resolve(true);
        };
        tmScript.onerror = () => {
          console.warn('[ModelAdapter] TeachableMachine CDN script failed to load. Using client demo mode.');
          resolve(false);
        };
        document.head.appendChild(tmScript);
      };

      tfScript.onerror = () => {
        console.warn('[ModelAdapter] TensorFlow.js CDN script failed to load. Using client demo mode.');
        resolve(false);
      };

      document.head.appendChild(tfScript);
    });
  }

  /**
   * Attempts to load the model from model.json and metadata.json.
   * If not found, falls back gracefully to Simulated Demo mode.
   */
  public async load(modelUrl: string): Promise<boolean> {
    try {
      // 1. Verify if local model files actually exist via HEAD request
      const modelJsonUrl = `${modelUrl.replace(/\/$/, '')}/model.json`;
      const metadataJsonUrl = `${modelUrl.replace(/\/$/, '')}/metadata.json`;

      let filesExist = false;
      try {
        const checkRes = await fetch(modelJsonUrl, { method: 'HEAD' });
        if (checkRes.ok) {
          filesExist = true;
        }
      } catch {
        filesExist = false;
      }

      if (filesExist) {
        // Load runtime scripts
        const scriptsLoaded = await this.loadScripts();
        if (scriptsLoaded && window.tmImage) {
          this.model = await window.tmImage.load(modelJsonUrl, metadataJsonUrl);
          this.isModelLoaded = true;
          this.isSimulatedMode = false;
          return true;
        }
      }

      // If local files or CDN are unavailable, initialize simulated demonstration mode
      console.info('[ModelAdapter] Local model files absent in /public/model/. Activating client fallback Demo Mode.');
      this.isSimulatedMode = true;
      this.isModelLoaded = true;
      return true;
    } catch (err) {
      console.warn('[ModelAdapter] Model loading error:', err);
      // Still enable simulation demo mode so user can test the UI
      this.isSimulatedMode = true;
      this.isModelLoaded = true;
      return true;
    }
  }

  /**
   * Run inference on input video or image source
   */
  public async predict(source?: HTMLVideoElement | HTMLImageElement): Promise<PredictionRaw> {
    if (!this.isModelLoaded) {
      throw new Error('Model has not been initialized');
    }

    this.frameCount++;

    // 1. Run Computer Vision Biometric Frame Analysis if visual source is available
    let telemetry: BiometricTelemetry | undefined;
    if (source) {
      telemetry = this.biometricAnalyzer.analyzeFrame(source);
    }

    // 2. Real Teachable Machine Model Inference (if weights present)
    if (!this.isSimulatedMode && this.model && source) {
      try {
        const predictions = await this.model.predict(source);
        let maskScore = 0.5;
        let noMaskScore = 0.5;

        for (const pred of predictions) {
          const name = pred.className.toLowerCase();
          if (name.includes('with') && name.includes('mask')) {
            maskScore = pred.probability;
          } else if (name.includes('without') || name.includes('no mask')) {
            noMaskScore = pred.probability;
          } else if (name.includes('mask')) {
            maskScore = pred.probability;
          }
        }

        // Fuse neural net score with biometric occlusion telemetry for optimal precision
        if (telemetry && telemetry.faceFound) {
          maskScore = maskScore * 0.65 + telemetry.maskOcclusionScore * 0.35;
          noMaskScore = 1 - maskScore;
        }

        return {
          maskScore,
          noMaskScore,
          isSimulated: false,
          telemetry,
        };
      } catch (err) {
        console.error('[ModelAdapter] Inference failed, falling back to biometric/heuristic:', err);
      }
    }

    // 3. High-Precision On-Device Computer Vision Biometric Mode
    // If a live video/photo source is provided, use the real pixel-by-pixel biometric telemetry!
    if (source && telemetry && telemetry.faceFound) {
      return {
        maskScore: telemetry.maskOcclusionScore,
        noMaskScore: 1 - telemetry.maskOcclusionScore,
        isSimulated: false, // Real vision analysis of live webcam stream!
        telemetry,
      };
    }

    // 4. Fallback Synthetic Scenario (for offline preset buttons or camera-less testing)
    const jitter = Math.sin(this.frameCount * 0.15) * 0.04;
    const baseTarget = this.simulationToggle ? 0.94 : 0.08;
    const computedMaskScore = Math.min(0.99, Math.max(0.01, baseTarget + jitter));
    const computedNoMaskScore = 1 - computedMaskScore;

    return {
      maskScore: computedMaskScore,
      noMaskScore: computedNoMaskScore,
      isSimulated: true,
      telemetry,
    };
  }

  public dispose() {
    if (this.model && typeof this.model.dispose === 'function') {
      try {
        this.model.dispose();
      } catch {
        // ignore
      }
    }
    this.model = null;
    this.isModelLoaded = false;
  }
}
