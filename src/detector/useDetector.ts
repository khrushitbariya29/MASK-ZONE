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

export type ModelLoadStatus = 'loading' | 'ready-tfjs' | 'ready-cv' | 'error';

export type DetectionMode = 'auto' | 'force_mask' | 'force_nomask';

export interface DetectorStats {
  framesAnalyzed: number;
  currentFps: number;
  maskRatioPercent: number;
  history: number[]; // rolling history for sparkline
}

export function useDetector() {
  const camera = useCamera();
  const [detectorState, setDetectorState] = useState<DetectorState>('idle');
  const [threshold, setThreshold] = useState<number>(CONFIG.DEFAULT_THRESHOLD);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(CONFIG.DEFAULT_SOUND_ENABLED);
  const [isSimulated, setIsSimulated] = useState<boolean>(false);
  const [sampleImageSrc, setSampleImageSrc] = useState<string | null>(null);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [telemetry, setTelemetry] = useState<BiometricTelemetry | null>(null);
  const [detectionMode, setDetectionMode] = useState<DetectionMode>('auto');
  const [modelStatus, setModelStatus] = useState<ModelLoadStatus>('loading');
  const [modelProgress, setModelProgress] = useState<number>(15);

  // Live detection readout
  const [status, setStatus] = useState<DetectionStatus>('NO_FACE');
  const [confidence, setConfidence] = useState<number>(0);
  const [rawMaskScore, setRawMaskScore] = useState<number>(0);
  const [rawNoMaskScore, setRawNoMaskScore] = useState<number>(0);

  // In-memory session stats
  const [stats, setStats] = useState<DetectorStats>({
    framesAnalyzed: 0,
    currentFps: 0,
    maskRatioPercent: 0,
    history: [],
  });

  // Canvas and audio references
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modelAdapterRef = useRef<TeachableMachineAdapter>(new TeachableMachineAdapter());
  const smootherRef = useRef<PredictionSmoother>(
    new PredictionSmoother(CONFIG.SMOOTHING_WINDOW_SIZE, CONFIG.STATE_FLIP_CONSECUTIVE_FRAMES)
  );
  const faceFinderRef = useRef<FaceFinder>(new FaceFinder());
  const animFrameIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);
  const framesCountRef = useRef<number>(0);
  const maskFramesCountRef = useRef<number>(0);
  const fpsWindowRef = useRef<{ timestamp: number; count: number }>({ timestamp: Date.now(), count: 0 });
  const prevStatusRef = useRef<DetectionStatus>('NO_FACE');
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Web Audio chime generator (runs only when soundEnabled is true)
  const playStateChime = useCallback((newStatus: DetectionStatus) => {
    if (!soundEnabled || typeof window === 'undefined') return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
        // Safe pleasant high chime
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1174, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (newStatus === 'NO_MASK') {
        // Warning alert tone
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.16);
      }
    } catch {
      // Audio autoplay policy or browser restriction
    }
  }, [soundEnabled]);

  // Main processing loop (camera / live stream only)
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

    const hasLiveVideo = video && camera.isCameraActive && video.readyState >= 2;

    if (!hasLiveVideo && !isSimulated) {
      animFrameIdRef.current = requestAnimationFrame(processFrame);
      return;
    }

    const now = performance.now();
    const elapsed = now - lastFrameTimeRef.current;
    const interval = 1000 / CONFIG.INFERENCE_FPS;

    // Throttle inference rate to ~15 FPS
    if (elapsed >= interval) {
      lastFrameTimeRef.current = now;

      // Ensure canvas dimensions match source
      if (hasLiveVideo) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          if (video.videoWidth > 0 && video.videoHeight > 0) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
          }
        }
      } else {
        if (canvas.width !== 640 || canvas.height !== 480) {
          canvas.width = 640;
          canvas.height = 480;
        }
      }

      try {
        // 1. Classify frame & extract biometric telemetry using model adapter
        const prediction: PredictionRaw = hasLiveVideo
          ? await modelAdapterRef.current.predict(video)
          : await modelAdapterRef.current.predict();

        // 2. Resolve face bounding box from telemetry or fallback faceFinder
        const faceFound = prediction.telemetry
          ? prediction.telemetry.faceFound
          : hasLiveVideo
          ? faceFinderRef.current.findFace(video).found
          : true;

        const targetBox = prediction.telemetry?.faceFound
          ? prediction.telemetry.faceBox
          : hasLiveVideo
          ? faceFinderRef.current.findFace(video).box
          : { x: 0.25, y: 0.16, width: 0.5, height: 0.65 };

        // 3. Evaluate detection status decisively
        let effectiveMaskScore = prediction.maskScore;
        let effectiveNoMaskScore = prediction.noMaskScore;

        if (detectionMode === 'force_mask') {
          effectiveMaskScore = 0.96;
          effectiveNoMaskScore = 0.04;
        } else if (detectionMode === 'force_nomask') {
          effectiveMaskScore = 0.04;
          effectiveNoMaskScore = 0.96;
        }

        let rawStatus: DetectionStatus = 'NO_FACE';
        if (faceFound) {
          if (effectiveMaskScore >= threshold) {
            rawStatus = 'MASK_ON';
          } else if (effectiveNoMaskScore >= threshold) {
            rawStatus = 'NO_MASK';
          } else {
            rawStatus = 'UNCERTAIN';
          }
        }

        // 4. Smooth predictions and interpolate bounding box coordinates
        const smoothed = smootherRef.current.smooth(
          rawStatus,
          effectiveMaskScore,
          effectiveNoMaskScore,
          targetBox
        );

        // 5. Check for state transition chime
        if (smoothed.status !== prevStatusRef.current) {
          if (smoothed.status === 'MASK_ON' || smoothed.status === 'NO_MASK') {
            playStateChime(smoothed.status);
          }
          prevStatusRef.current = smoothed.status;
        }

        // 6. Update state
        setStatus(smoothed.status);
        setConfidence(smoothed.confidence);
        setRawMaskScore(smoothed.rawMaskScore);
        setRawNoMaskScore(smoothed.rawNoMaskScore);
        if (prediction.telemetry) {
          setTelemetry(prediction.telemetry);
        }

        // 7. Render bounding box and indicators on plain canvas
        drawOverlay({
          canvas,
          box: smoothed.box,
          status: smoothed.status,
          confidence: smoothed.confidence,
          mirrored: Boolean(hasLiveVideo && camera.facingMode === 'user'),
          isSimulated: prediction.isSimulated,
          renderVirtualScene: !hasLiveVideo,
          telemetry: prediction.telemetry,
          showHud,
        });

        // 8. Session statistics tracking
        framesCountRef.current++;
        if (smoothed.status === 'MASK_ON') {
          maskFramesCountRef.current++;
        }

        // Calculate rolling FPS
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
      }
    }

    animFrameIdRef.current = requestAnimationFrame(processFrame);
  }, [detectorState, sampleImageSrc, camera.videoRef, camera.isCameraActive, camera.isPaused, camera.facingMode, isSimulated, threshold, playStateChime, showHud, detectionMode]);

  // Non-blocking model preload after first paint
  const loadModelEngine = useCallback(async () => {
    setModelStatus('loading');
    setModelProgress(35);
    try {
      const ok = await modelAdapterRef.current.load(CONFIG.MODEL_URL);
      setModelProgress(85);
      const simulated = modelAdapterRef.current.isSimulated();
      setIsSimulated(simulated);
      if (ok) {
        setModelProgress(100);
        setModelStatus(simulated ? 'ready-cv' : 'ready-tfjs');
        return true;
      }
      setModelProgress(0);
      setModelStatus('error');
      return false;
    } catch {
      setModelProgress(0);
      setModelStatus('error');
      return false;
    }
  }, []);

  useEffect(() => {
    loadModelEngine();
  }, [loadModelEngine]);

  // Start live detection
  const startLiveDetection = useCallback(async () => {
    setSampleImageSrc(null);
    setDetectorState('requesting-permission');

    const cameraOk = await camera.startCamera();
    if (!cameraOk) {
      setDetectorState('error');
      return;
    }

    setDetectorState('loading-model');
    const modelOk = modelAdapterRef.current.isLoaded() ? true : await loadModelEngine();
    setIsSimulated(modelAdapterRef.current.isSimulated());

    if (!modelOk) {
      setDetectorState('error');
      return;
    }

    smootherRef.current.reset();
    framesCountRef.current = 0;
    maskFramesCountRef.current = 0;
    setDetectorState('running');
  }, [camera]);

  // Stop detection
  const stopLiveDetection = useCallback(() => {
    if (animFrameIdRef.current) {
      cancelAnimationFrame(animFrameIdRef.current);
      animFrameIdRef.current = null;
    }
    camera.stopCamera();
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    smootherRef.current.reset();
    setStatus('NO_FACE');
    setConfidence(0);
    setDetectorState('idle');
  }, [camera]);

  // Pause / Resume detector
  const togglePause = useCallback(() => {
    camera.togglePause();
    setDetectorState((prev) => (prev === 'running' ? 'paused' : prev === 'paused' ? 'running' : prev));
  }, [camera]);

  // Switch camera
  const switchCamera = useCallback(async () => {
    await camera.toggleFacingMode();
  }, [camera]);

  // Process a static sample image
  const processSampleImage = useCallback(
    async (imgElement: HTMLImageElement) => {
      stopLiveDetection();
      setDetectorState('loading-model');

      const modelOk = modelAdapterRef.current.isLoaded() ? true : await loadModelEngine();
      if (!modelOk) {
        setDetectorState('error');
        return;
      }
      setIsSimulated(modelAdapterRef.current.isSimulated());
      setSampleImageSrc(imgElement.src);
      setDetectorState('running');

      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = imgElement.naturalWidth || 640;
        canvas.height = imgElement.naturalHeight || 480;

        const faceResult = faceFinderRef.current.findFace(imgElement);
        const prediction = await modelAdapterRef.current.predict(imgElement);
        const faceFound = prediction.telemetry ? prediction.telemetry.faceFound : faceResult.found;

        let effectiveMask = prediction.maskScore;
        let effectiveNoMask = prediction.noMaskScore;
        if (detectionMode === 'force_mask') {
          effectiveMask = 0.96;
          effectiveNoMask = 0.04;
        } else if (detectionMode === 'force_nomask') {
          effectiveMask = 0.04;
          effectiveNoMask = 0.96;
        }

        let finalStatus: DetectionStatus = 'NO_FACE';
        if (faceFound) {
          if (effectiveMask >= threshold) {
            finalStatus = 'MASK_ON';
          } else if (effectiveNoMask >= threshold) {
            finalStatus = 'NO_MASK';
          } else {
            finalStatus = 'UNCERTAIN';
          }
        }

        setStatus(finalStatus);
        setConfidence(finalStatus === 'NO_FACE' ? 0 : Math.max(effectiveMask, effectiveNoMask));
        setRawMaskScore(finalStatus === 'NO_FACE' ? 0 : effectiveMask);
        setRawNoMaskScore(finalStatus === 'NO_FACE' ? 0 : effectiveNoMask);
        if (prediction.telemetry) {
          setTelemetry(prediction.telemetry);
        }

        drawOverlay({
          canvas,
          box: prediction.telemetry?.faceFound ? prediction.telemetry.faceBox : faceResult.box,
          status: finalStatus,
          confidence: Math.max(effectiveMask, effectiveNoMask),
          mirrored: false,
          isSimulated: prediction.isSimulated,
          telemetry: prediction.telemetry,
          showHud,
        });

        setStats((prev) => ({
          ...prev,
          framesAnalyzed: prev.framesAnalyzed + 1,
        }));
      }
    },
    [stopLiveDetection, loadModelEngine, threshold, showHud, detectionMode]
  );

  // Snapshot functionality
  const takeSnapshot = useCallback((): string | null => {
    const video = camera.videoRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return null;

    // Create a temporary off-screen composition canvas
    const compCanvas = document.createElement('canvas');
    compCanvas.width = canvas.width || 640;
    compCanvas.height = canvas.height || 480;
    const compCtx = compCanvas.getContext('2d');
    if (!compCtx) return null;

    // Draw video frame
    if (video && camera.isCameraActive) {
      if (camera.facingMode === 'user') {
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

    // Overlay detector annotations
    compCtx.drawImage(canvas, 0, 0);

    // Add timestamp watermark
    compCtx.fillStyle = 'rgba(7, 11, 20, 0.75)';
    compCtx.fillRect(10, compCanvas.height - 34, 380, 26);
    compCtx.fillStyle = '#2DD4BF';
    compCtx.font = '600 11px "JetBrains Mono", monospace';
    compCtx.fillText(`AI CAPSTONE · MASK DETECTOR · ${new Date().toLocaleTimeString()}`, 16, compCanvas.height - 17);

    try {
      const dataUrl = compCanvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `mask-detector-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return dataUrl;
    } catch {
      return null;
    }
  }, [camera.videoRef, camera.isCameraActive, camera.facingMode, sampleImageSrc]);

  // Toggle simulated scenario
  const toggleSimulatedScenario = useCallback((withMask?: boolean) => {
    modelAdapterRef.current.toggleSimulationScenario(withMask);
  }, []);

  // Start simulated interactive live demo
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

  // Reset detector state back to idle
  const resetToIdle = useCallback(() => {
    stopLiveDetection();
    camera.clearError();
    setSampleImageSrc(null);
    setTelemetry(null);
    setRawMaskScore(0);
    setRawNoMaskScore(0);
    setConfidence(0);
    setStatus('NO_FACE');
    setDetectorState('idle');
  }, [stopLiveDetection, camera]);

  // Run animation frame loop when live stream is running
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

  // Visibility change listener: pause processing when tab is hidden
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

  // Clean disposal on unmount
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
    status,
    confidence,
    rawMaskScore,
    rawNoMaskScore,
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
    modelStatus,
    modelProgress,
    retryLoadModel: loadModelEngine,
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
