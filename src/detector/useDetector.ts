import { useState, useRef, useEffect, useCallback } from 'react';
import { CONFIG } from '../config';
import { TeachableMachineAdapter, PredictionRaw } from './modelAdapter';
import { PredictionSmoother, DetectionStatus } from './smoothing';
import { FaceFinder } from './faceFinder';
import { drawOverlay } from './drawOverlay';
import { useCamera } from './useCamera';
import { BiometricTelemetry } from './biometricAnalyzer';

export type DetectorState =
  | 'idle'
  | 'requesting-permission'
  | 'loading-model'
  | 'running'
  | 'paused'
  | 'error';

export type DetectionMode = 'auto' | 'force_mask' | 'force_nomask';

export interface DetectorStats {
  framesAnalyzed: number;
  currentFps: number;
  maskRatioPercent: number;
  history: number[];
}

export function useDetector() {
  const camera = useCamera();
  const [detectorState, setDetectorState] = useState<DetectorState>('idle');
  const [threshold, setThreshold] = useState<number>(CONFIG.DEFAULT_THRESHOLD);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(CONFIG.DEFAULT_SOUND_ENABLED);
  const [isMirrored, setIsMirrored] = useState<boolean>(true);
  const [isSimulated, setIsSimulated] = useState<boolean>(false);
  const [sampleImageSrc, setSampleImageSrc] = useState<string | null>(null);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [telemetry, setTelemetry] = useState<BiometricTelemetry | null>(null);
  const [engineLabel, setEngineLabel] = useState<string>('BlazeFace Neural + Biometric ROI');
  const [faceCount, setFaceCount] = useState<number>(0);
  const [detectionMode, setDetectionMode] = useState<DetectionMode>('auto');

  const [status, setStatus] = useState<DetectionStatus>('NO_FACE');
  const [confidence, setConfidence] = useState<number>(0);
  const [rawMaskScore, setRawMaskScore] = useState<number>(0);
  const [rawNoMaskScore, setRawNoMaskScore] = useState<number>(0);

  const [stats, setStats] = useState<DetectorStats>({
    framesAnalyzed: 0,
    currentFps: 0,
    maskRatioPercent: 0,
    history: [],
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modelAdapterRef = useRef<TeachableMachineAdapter>(new TeachableMachineAdapter());
  const smootherRef = useRef<PredictionSmoother>(
    new PredictionSmoother(CONFIG.SMOOTHING_WINDOW_SIZE, CONFIG.STATE_FLIP_CONSECUTIVE_FRAMES)
  );
  const faceFinderRef = useRef<FaceFinder>(new FaceFinder());
  const animFrameIdRef = useRef<number | null>(null);
  const isPredictingRef = useRef<boolean>(false);
  const lastFrameTimeRef = useRef<number>(0);
  const framesCountRef = useRef<number>(0);
  const maskFramesCountRef = useRef<number>(0);
  const fpsWindowRef = useRef<{ timestamp: number; count: number }>({ timestamp: Date.now(), count: 0 });
  const prevStatusRef = useRef<DetectionStatus>('NO_FACE');
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playStateChime = useCallback((newStatus: DetectionStatus) => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.04, now);

      if (newStatus === 'MASK_ON') {
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1174, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (newStatus === 'NO_MASK') {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.16);
      }
    } catch {
      // ignore autoplay restriction
    }
  }, [soundEnabled]);

  const classifyWithThreshold = useCallback(
    (
      faceFound: boolean,
      maskScore: number,
      noMaskScore: number,
      coverageRating?: BiometricTelemetry['coverageRating']
    ): DetectionStatus => {
      if (!faceFound) return 'NO_FACE';
      if (coverageRating === 'PARTIAL_OR_EXPOSED') return 'UNCERTAIN';
      if (maskScore >= threshold) return 'MASK_ON';
      if (noMaskScore >= threshold || maskScore < 0.38) return 'NO_MASK';
      return 'UNCERTAIN';
    },
    [threshold]
  );

  // Main live camera processing loop with async mutex guard (prevents overlapping frames)
  const processFrame = useCallback(async () => {
    if ((detectorState !== 'running' && detectorState !== 'paused') || sampleImageSrc) {
      return;
    }

    const video = camera.videoRef.current;
    const canvas = canvasRef.current;

    if (!canvas || camera.isPaused) {
      animFrameIdRef.current = requestAnimationFrame(processFrame);
      return;
    }

    const hasLiveVideo = Boolean(video && camera.isCameraActive && video.readyState >= 2 && video.videoWidth > 0);
    if (!hasLiveVideo && !isSimulated) {
      animFrameIdRef.current = requestAnimationFrame(processFrame);
      return;
    }

    const now = performance.now();
    const elapsed = now - lastFrameTimeRef.current;
    const interval = 1000 / CONFIG.INFERENCE_FPS;

    if (elapsed >= interval && !isPredictingRef.current) {
      isPredictingRef.current = true;
      lastFrameTimeRef.current = now;

      if (hasLiveVideo && video) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
      } else if (canvas.width !== 640 || canvas.height !== 480) {
        canvas.width = 640;
        canvas.height = 480;
      }

      try {
        const prediction: PredictionRaw = hasLiveVideo && video
          ? await modelAdapterRef.current.predict(video)
          : await modelAdapterRef.current.predict();

        setEngineLabel(prediction.engineLabel);
        const tele = prediction.telemetry;
        const faceFound = tele ? tele.faceFound : false;
        const detectedCount = tele ? tele.faceCount : 0;
        setFaceCount(detectedCount);

        const targetBox = tele?.faceBox || { x: 0.25, y: 0.16, width: 0.5, height: 0.65 };

        const rawStatus = classifyWithThreshold(
          faceFound,
          prediction.maskScore,
          prediction.noMaskScore,
          tele?.coverageRating
        );

        const smoothed = smootherRef.current.smooth(
          rawStatus,
          prediction.maskScore,
          prediction.noMaskScore,
          faceFound ? targetBox : undefined
        );

        if (smoothed.status !== prevStatusRef.current) {
          if (smoothed.status === 'MASK_ON' || smoothed.status === 'NO_MASK') {
            playStateChime(smoothed.status);
          }
          prevStatusRef.current = smoothed.status;
        }

        setStatus(smoothed.status);
        setConfidence(smoothed.confidence);
        setRawMaskScore(smoothed.rawMaskScore);
        setRawNoMaskScore(smoothed.rawNoMaskScore);
        if (tele) {
          setTelemetry(tele);
        }

        drawOverlay({
          canvas,
          box: smoothed.box,
          status: smoothed.status,
          confidence: smoothed.confidence,
          mirrored: Boolean(hasLiveVideo && isMirrored),
          isSimulated: prediction.isSimulated,
          telemetry: tele,
          showHud,
        });

        framesCountRef.current++;
        if (smoothed.status === 'MASK_ON') {
          maskFramesCountRef.current++;
        }

        fpsWindowRef.current.count++;
        const currentMs = Date.now();
        if (currentMs - fpsWindowRef.current.timestamp >= 1000) {
          const fps = fpsWindowRef.current.count;
          fpsWindowRef.current = { timestamp: currentMs, count: 0 };
          const maskPct =
            framesCountRef.current > 0
              ? Math.round((maskFramesCountRef.current / framesCountRef.current) * 100)
              : 0;

          setStats((prev) => {
            const nextHistory = [...prev.history, maskPct];
            if (nextHistory.length > CONFIG.STATS_HISTORY_SECONDS) {
              nextHistory.shift();
            }
            return {
              framesAnalyzed: framesCountRef.current,
              currentFps: fps,
              maskRatioPercent: maskPct,
              history: nextHistory,
            };
          });
        }
      } catch (err) {
        console.error('[useDetector] Inference error:', err);
      } finally {
        isPredictingRef.current = false;
      }
    }

    animFrameIdRef.current = requestAnimationFrame(processFrame);
  }, [
    detectorState,
    sampleImageSrc,
    camera.videoRef,
    camera.isCameraActive,
    camera.isPaused,
    isMirrored,
    isSimulated,
    classifyWithThreshold,
    playStateChime,
    showHud,
  ]);

  const startLiveDetection = useCallback(async () => {
    setSampleImageSrc(null);
    setDetectorState('requesting-permission');

    const cameraOk = await camera.startCamera();
    if (!cameraOk) {
      setDetectorState('error');
      return;
    }

    setDetectorState('loading-model');
    const modelOk = await modelAdapterRef.current.load(CONFIG.MODEL_URL);
    setIsSimulated(modelAdapterRef.current.isSimulated());

    if (!modelOk) {
      setDetectorState('error');
      return;
    }

    smootherRef.current.reset();
    framesCountRef.current = 0;
    maskFramesCountRef.current = 0;
    setFaceCount(0);
    setDetectorState('running');
  }, [camera]);

  const stopLiveDetection = useCallback(() => {
    if (animFrameIdRef.current) {
      cancelAnimationFrame(animFrameIdRef.current);
      animFrameIdRef.current = null;
    }
    isPredictingRef.current = false;
    camera.stopCamera();
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    smootherRef.current.reset();
    setStatus('NO_FACE');
    setConfidence(0);
    setFaceCount(0);
    setDetectorState('idle');
  }, [camera]);

  const togglePause = useCallback(() => {
    camera.togglePause();
    setDetectorState((prev) => (prev === 'running' ? 'paused' : prev === 'paused' ? 'running' : prev));
  }, [camera]);

  const switchCamera = useCallback(async () => {
    const nextIsUser = camera.facingMode !== 'user';
    setIsMirrored(nextIsUser);
    await camera.toggleFacingMode();
  }, [camera]);

  // Process static uploaded image using unified BlazeFace + Landmark Biometric pipeline
  const processSampleImage = useCallback(
    async (imgElement: HTMLImageElement) => {
      stopLiveDetection();
      setDetectorState('loading-model');

      await modelAdapterRef.current.load(CONFIG.MODEL_URL);
      setIsSimulated(modelAdapterRef.current.isSimulated());
      setSampleImageSrc(imgElement.src);
      setDetectorState('running');

      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = imgElement.naturalWidth || 640;
        canvas.height = imgElement.naturalHeight || 480;

        const prediction = await modelAdapterRef.current.predict(imgElement);
        setEngineLabel(prediction.engineLabel);
        const tele = prediction.telemetry;
        const faceFound = tele ? tele.faceFound : false;
        setFaceCount(tele ? tele.faceCount : 0);

        const finalStatus = classifyWithThreshold(
          faceFound,
          prediction.maskScore,
          prediction.noMaskScore,
          tele?.coverageRating
        );

        const confValue = faceFound ? Math.max(prediction.maskScore, prediction.noMaskScore) : 0;
        setStatus(finalStatus);
        setConfidence(confValue);
        setRawMaskScore(prediction.maskScore);
        setRawNoMaskScore(prediction.noMaskScore);
        if (tele) {
          setTelemetry(tele);
        }

        drawOverlay({
          canvas,
          box: tele?.faceBox || { x: 0.25, y: 0.16, width: 0.5, height: 0.65 },
          status: finalStatus,
          confidence: confValue,
          mirrored: false,
          isSimulated: prediction.isSimulated,
          telemetry: tele,
          showHud,
        });

        setStats((prev) => ({
          ...prev,
          framesAnalyzed: prev.framesAnalyzed + 1,
        }));
      }
    },
    [stopLiveDetection, classifyWithThreshold, showHud]
  );

  // Accurate Snapshot Composition matching live mirrored preview + readable canvas HUD
  const takeSnapshot = useCallback((): string | null => {
    const video = camera.videoRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const compCanvas = document.createElement('canvas');
    compCanvas.width = canvas.width || 640;
    compCanvas.height = canvas.height || 480;
    const compCtx = compCanvas.getContext('2d');
    if (!compCtx) return null;

    if (video && camera.isCameraActive) {
      if (isMirrored) {
        compCtx.save();
        compCtx.scale(-1, 1);
        compCtx.drawImage(video, -compCanvas.width, 0, compCanvas.width, compCanvas.height);
        compCtx.restore();
      } else {
        compCtx.drawImage(video, 0, 0, compCanvas.width, compCanvas.height);
      }
    } else if (sampleImageSrc) {
      const img = new Image();
      img.src = sampleImageSrc;
      compCtx.drawImage(img, 0, 0, compCanvas.width, compCanvas.height);
    }

    // Canvas HUD & boxes already match visual preview coordinates and forward text
    compCtx.drawImage(canvas, 0, 0);

    try {
      const dataUrl = compCanvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `mask-zone-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return dataUrl;
    } catch {
      return null;
    }
  }, [camera.videoRef, camera.isCameraActive, isMirrored, sampleImageSrc]);

  const toggleSimulatedScenario = useCallback((withMask?: boolean) => {
    modelAdapterRef.current.toggleSimulationScenario(withMask);
  }, []);

  const startSimulatedLiveDemo = useCallback(async () => {
    camera.stopCamera();
    camera.clearError();
    setSampleImageSrc(null);
    setIsSimulated(true);
    modelAdapterRef.current.setSimulatedMode(true);
    await modelAdapterRef.current.load(CONFIG.MODEL_URL);
    smootherRef.current.reset();
    framesCountRef.current = 0;
    maskFramesCountRef.current = 0;
    setDetectorState('running');
  }, [camera]);

  const resetToIdle = useCallback(() => {
    stopLiveDetection();
    camera.clearError();
    setSampleImageSrc(null);
    setTelemetry(null);
    setRawMaskScore(0);
    setRawNoMaskScore(0);
    setConfidence(0);
    setFaceCount(0);
    setStatus('NO_FACE');
    setDetectorState('idle');
  }, [stopLiveDetection, camera]);

  useEffect(() => {
    if (detectorState === 'running' && !sampleImageSrc) {
      animFrameIdRef.current = requestAnimationFrame(processFrame);
    }
    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
        animFrameIdRef.current = null;
      }
    };
  }, [detectorState, sampleImageSrc, processFrame]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && detectorState === 'running') {
        if (animFrameIdRef.current) {
          cancelAnimationFrame(animFrameIdRef.current);
          animFrameIdRef.current = null;
        }
      } else if (!document.hidden && detectorState === 'running' && !sampleImageSrc) {
        animFrameIdRef.current = requestAnimationFrame(processFrame);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [detectorState, sampleImageSrc, processFrame]);

  useEffect(() => {
    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      modelAdapterRef.current.dispose();
    };
  }, []);

  return {
    videoRef: camera.videoRef,
    canvasRef,
    detectorState,
    cameraError: camera.cameraError,
    facingMode: camera.facingMode,
    isCameraActive: camera.isCameraActive,
    isPaused: camera.isPaused,
    isMirrored,
    setIsMirrored,
    status,
    confidence,
    rawMaskScore,
    rawNoMaskScore,
    faceCount,
    engineLabel,
    stats,
    threshold,
    setThreshold,
    soundEnabled,
    setSoundEnabled,
    isSimulated,
    sampleImageSrc,
    showHud,
    setShowHud,
    telemetry,
    detectionMode,
    setDetectionMode,
    faceFinderRef,
    startLiveDetection,
    stopLiveDetection,
    startSimulatedLiveDemo,
    resetToIdle,
    togglePause,
    switchCamera,
    processSampleImage,
    takeSnapshot,
    toggleSimulatedScenario,
  };
}
