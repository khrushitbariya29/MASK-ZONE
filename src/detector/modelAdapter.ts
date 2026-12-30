/**
 * Pluggable Model Adapter for Face Mask Detection.
 * Combines:
 * 1. TensorFlow.js BlazeFace Neural Face & Landmark Detector (auto-loaded on demand)
 * 2. Optional Google Teachable Machine exported mask classifier weights (/public/model/)
 * 3. Landmark-anchored Biometric ROI occlusion analyzer
 */

import { BiometricAnalyzer, BiometricTelemetry } from './biometricAnalyzer';
import { FaceFinder } from './faceFinder';
import { CONFIG } from '../config';

export interface PredictionRaw {
  maskScore: number;
  noMaskScore: number;
  isSimulated: boolean;
  engineLabel: string;
  telemetry?: BiometricTelemetry;
}

export interface IModelAdapter {
  load(modelUrl: string): Promise<boolean>;
  predict(source?: HTMLVideoElement | HTMLImageElement): Promise<PredictionRaw>;
  isLoaded(): boolean;
  dispose(): void;
}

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
  private faceFinder: FaceFinder = new FaceFinder();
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

  public toggleSimulationScenario(withMask?: boolean) {
    if (typeof withMask === 'boolean') {
      this.simulationToggle = withMask;
    } else {
      this.simulationToggle = !this.simulationToggle;
    }
  }

  private async loadScripts(): Promise<boolean> {
    if (window.tmImage) return true;

    return new Promise((resolve) => {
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

        tmScript.onload = () => resolve(true);
        tmScript.onerror = () => resolve(false);
        document.head.appendChild(tmScript);
      };

      tfScript.onerror = () => resolve(false);
      document.head.appendChild(tfScript);
    });
  }

  public async load(modelUrl: string): Promise<boolean> {
    try {
      // Pre-load BlazeFace Neural Face & Landmark Detector in parallel with optional TM model check
      const neuralReadyPromise = this.faceFinder.ensureNeuralModel();

      const modelJsonUrl = `${modelUrl.replace(/\/$/, '')}/model.json`;
      const metadataJsonUrl = `${modelUrl.replace(/\/$/, '')}/metadata.json`;

      let filesExist = false;
      if (CONFIG.USE_CUSTOM_TM_MODEL) {
        try {
          const checkRes = await fetch(modelJsonUrl, { method: 'HEAD' });
          const contentType = checkRes.headers.get('content-type') || '';
          // Ensure SPA HTML fallback (text/html 200) is not mistaken for model.json
          if (checkRes.ok && contentType.toLowerCase().includes('json')) {
            filesExist = true;
          }
        } catch {
          filesExist = false;
        }
      }

      await neuralReadyPromise;

      if (filesExist) {
        const scriptsLoaded = await this.loadScripts();
        if (scriptsLoaded && window.tmImage) {
          this.model = await window.tmImage.load(modelJsonUrl, metadataJsonUrl);
          this.isModelLoaded = true;
          this.isSimulatedMode = false;
          return true;
        }
      }

      this.isSimulatedMode = false;
      this.isModelLoaded = true;
      return true;
    } catch (err) {
      console.warn('[ModelAdapter] Model loading warning:', err);
      this.isSimulatedMode = false;
      this.isModelLoaded = true;
      return true;
    }
  }

  public async predict(source?: HTMLVideoElement | HTMLImageElement): Promise<PredictionRaw> {
    if (!this.isModelLoaded) {
      throw new Error('Model has not been initialized');
    }

    this.frameCount++;

    if (source) {
      // 1. Run BlazeFace Neural Face & 6-Landmark Detection (or YCbCr fallback)
      const faceResult = await this.faceFinder.detectFaces(source);

      // 2. Analyze Mask Occlusion Anchored Directly on Face Landmarks
      const telemetry = this.biometricAnalyzer.analyzeFrame(source, faceResult);
      const engineLabel =
        faceResult.engine === 'BLAZEFACE_NN'
          ? this.model
            ? 'BlazeFace + Teachable Machine'
            : 'BlazeFace Neural + Biometric ROI'
          : 'YCbCr Biometric Fallback';

      // 3. Optional Teachable Machine CNN Classifier Fusion (if /public/model/model.json exists)
      if (this.model && telemetry.faceFound) {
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

          maskScore = maskScore * 0.65 + telemetry.maskOcclusionScore * 0.35;
          noMaskScore = 1 - maskScore;

          return {
            maskScore,
            noMaskScore,
            isSimulated: false,
            engineLabel,
            telemetry,
          };
        } catch (err) {
          console.error('[ModelAdapter] TM inference failed, using BlazeFace + Biometric:', err);
        }
      }

      return {
        maskScore: telemetry.faceFound ? telemetry.maskOcclusionScore : 0,
        noMaskScore: telemetry.faceFound ? 1 - telemetry.maskOcclusionScore : 0,
        isSimulated: false,
        engineLabel,
        telemetry,
      };
    }

    // Fallback when no visual source is supplied
    const jitter = Math.sin(this.frameCount * 0.15) * 0.04;
    const baseTarget = this.simulationToggle ? 0.94 : 0.08;
    const computedMaskScore = Math.min(0.99, Math.max(0.01, baseTarget + jitter));

    return {
      maskScore: computedMaskScore,
      noMaskScore: 1 - computedMaskScore,
      isSimulated: true,
      engineLabel: 'Simulation Preset',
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
