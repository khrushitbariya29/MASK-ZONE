import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  Camera,
  CameraOff,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Download,
  Upload,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
  Trash2,
  ShieldCheck,
  Maximize2,
  Minimize2,
  Sliders,
  UserX,
  Lock,
  Activity,
  FlipHorizontal2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useDetector } from '../detector/useDetector';
import { DetectionStatus } from '../detector/smoothing';
import { BackgroundDetectionMood } from './LiveBackground';
import { ScrambleText, MagneticButton } from './MotionPrimitives';
import { LiquidCard } from './LiquidCard';

type InputMode = 'camera' | 'upload';

interface HistoryEvent {
  id: number;
  status: DetectionStatus;
  confidence: number;
  time: string;
}

interface DetectorProps {
  onMoodChange?: (mood: BackgroundDetectionMood) => void;
}

const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp'];

export const Detector: React.FC<DetectorProps> = ({ onMoodChange }) => {
  const {
    videoRef,
    canvasRef,
    detectorState,
    cameraError,
    isCameraActive,
    isPaused,
    facingMode,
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
    sampleImageSrc,
    showHud,
    setShowHud,
    telemetry,
    startLiveDetection,
    stopLiveDetection,
    resetToIdle,
    togglePause,
    switchCamera,
    processSampleImage,
    takeSnapshot,
  } = useDetector();

  const [mode, setMode] = useState<InputMode>('camera');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessingUpload, setIsProcessingUpload] = useState(false);
  const [uploadError, setUploadError] = useState<{ title: string; detail: string } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [snapshotToast, setSnapshotToast] = useState(false);
  const [showTelemetry, setShowTelemetry] = useState(false);
  const [historyEvents, setHistoryEvents] = useState<HistoryEvent[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const lastLoggedRef = useRef<{ status: DetectionStatus; at: number }>({ status: 'NO_FACE', at: 0 });
  const eventCounterRef = useRef(0);

  const cameraSupported =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Broadcast live detection verdict to the WebGL LiveBackground shader
  useEffect(() => {
    if (!onMoodChange) return;
    const isActiveResult = (detectorState === 'running' && !isPaused) || Boolean(sampleImageSrc);
    if (!isActiveResult) {
      onMoodChange('idle');
      return;
    }
    if (status === 'MASK_ON') onMoodChange('mask');
    else if (status === 'NO_MASK') onMoodChange('nomask');
    else if (status === 'UNCERTAIN') onMoodChange('warn');
    else onMoodChange('idle');
  }, [detectorState, isPaused, sampleImageSrc, status, onMoodChange]);

  // Append last 10 real classification events to history timeline
  useEffect(() => {
    const isActiveResult = (detectorState === 'running' && !isPaused) || Boolean(sampleImageSrc);
    if (!isActiveResult || status === 'NO_FACE') return;

    const now = Date.now();
    const changed = lastLoggedRef.current.status !== status;
    const cooldownElapsed = now - lastLoggedRef.current.at > 2600;
    if (!changed && !cooldownElapsed && !sampleImageSrc) return;

    lastLoggedRef.current = { status, at: now };
    eventCounterRef.current += 1;
    const nextEvent: HistoryEvent = {
      id: eventCounterRef.current,
      status,
      confidence: Math.round(confidence * 100),
      time: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };

    setHistoryEvents((prev) => [nextEvent, ...prev].slice(0, 10));
  }, [status, confidence, detectorState, isPaused, sampleImageSrc]);

  const switchMode = (nextMode: InputMode) => {
    if (nextMode === mode) return;
    setUploadError(null);
    setIsProcessingUpload(false);
    if (nextMode === 'upload') {
      stopLiveDetection();
    } else {
      loadedImageRef.current = null;
      resetToIdle();
    }
    setMode(nextMode);
  };

  const handleFile = useCallback(
    (file: File) => {
      setUploadError(null);

      const validMime =
        ALLOWED_TYPES.includes(file.type) || /\.(png|jpe?g|webp|gif|bmp)$/i.test(file.name);
      if (!validMime) {
        loadedImageRef.current = null;
        resetToIdle();
        setUploadError({
          title: 'Invalid file type',
          detail: `"${file.name}" is not a supported image. Please upload PNG, JPG, or WebP.`,
        });
        return;
      }

      if (file.size > MAX_FILE_BYTES) {
        loadedImageRef.current = null;
        resetToIdle();
        setUploadError({
          title: 'File too large',
          detail: `"${file.name}" exceeds 15 MB. Please select a smaller image.`,
        });
        return;
      }

      setIsProcessingUpload(true);
      const reader = new FileReader();
      reader.onerror = () => {
        setIsProcessingUpload(false);
        setUploadError({
          title: 'Could not read file',
          detail: 'There was a problem reading this image from disk. Please retry.',
        });
      };
      reader.onload = (event) => {
        const src = event.target?.result;
        if (typeof src !== 'string') {
          setIsProcessingUpload(false);
          setUploadError({
            title: 'Invalid image data',
            detail: 'Please select another PNG, JPG, or WebP photo.',
          });
          return;
        }
        const img = new Image();
        img.onerror = () => {
          setIsProcessingUpload(false);
          loadedImageRef.current = null;
          resetToIdle();
          setUploadError({
            title: 'Image failed to load',
            detail: 'This file could not be decoded. Please upload another photo.',
          });
        };
        img.onload = async () => {
          loadedImageRef.current = img;
          try {
            await processSampleImage(img);
          } finally {
            setIsProcessingUpload(false);
          }
        };
        img.src = src;
      };
      reader.readAsDataURL(file);
    },
    [processSampleImage, resetToIdle]
  );

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
    e.target.value = '';
  };

  const handleClearImage = () => {
    setUploadError(null);
    setIsProcessingUpload(false);
    loadedImageRef.current = null;
    resetToIdle();
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleSnapshot = () => {
    takeSnapshot();
    setSnapshotToast(true);
    setTimeout(() => setSnapshotToast(false), 2600);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const confPercent = Math.round(confidence * 100);
  const maskScorePct = Math.round(rawMaskScore * 100);
  const noMaskScorePct = Math.round(rawNoMaskScore * 100);
  const hasActiveResult =
    (detectorState === 'running' && !isPaused) || Boolean(sampleImageSrc);
  const isBusy =
    detectorState === 'requesting-permission' ||
    detectorState === 'loading-model' ||
    isProcessingUpload;

  // Dynamic border accent matching live detection mood
  const panelGlowBorder =
    !hasActiveResult
      ? 'border-white/15'
      : status === 'MASK_ON'
      ? 'border-brand-ok/60 shadow-[0_0_50px_rgba(0,255,157,0.16)]'
      : status === 'NO_MASK'
      ? 'border-brand-bad/60 shadow-[0_0_50px_rgba(255,77,109,0.16)]'
      : status === 'UNCERTAIN'
      ? 'border-brand-warn/50'
      : 'border-white/15';

  // Animated SVG confidence ring geometry
  const ringRadius = 32;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - (hasActiveResult && status !== 'NO_FACE' ? confidence : 0));

  const renderVerdictBadge = () => {
    if (!hasActiveResult) {
      return {
        label: 'Awaiting Input',
        hint: mode === 'camera' ? 'Click Start Live Camera to scan in real time.' : 'Upload a face photo to run inference.',
        icon: <Activity className="w-5 h-5 text-brand-cyan" aria-hidden="true" />,
        pill: 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/30',
        ringStroke: '#00E5FF',
      };
    }

    switch (status) {
      case 'MASK_ON':
        return {
          label: `Mask ON ✓ ${confPercent}%`,
          hint: telemetry?.decisionReason || 'Protective mask clearly covers nose and mouth.',
          icon: <CheckCircle2 className="w-5 h-5 text-brand-ok" aria-hidden="true" />,
          pill: 'text-brand-ok bg-brand-ok/15 border-brand-ok/40',
          ringStroke: '#00FF9D',
        };
      case 'NO_MASK':
        return {
          label: `No Mask ✕ ${confPercent}%`,
          hint: telemetry?.decisionReason || 'Unmasked lower face detected inside frame.',
          icon: <AlertCircle className="w-5 h-5 text-brand-bad" aria-hidden="true" />,
          pill: 'text-brand-bad bg-brand-bad/15 border-brand-bad/40',
          ringStroke: '#FF4D6D',
        };
      case 'UNCERTAIN':
        return {
          label: `Improper Mask · ${confPercent}%`,
          hint: telemetry?.decisionReason || 'Low confidence or partial coverage — pull mask over nose.',
          icon: <HelpCircle className="w-5 h-5 text-brand-warn" aria-hidden="true" />,
          pill: 'text-brand-warn bg-brand-warn/15 border-brand-warn/40',
          ringStroke: '#FFC145',
        };
      default:
        return {
          label: 'No Face Found',
          hint: telemetry?.decisionReason || 'Center face clearly with frontal lighting.',
          icon: <UserX className="w-5 h-5 text-brand-muted" aria-hidden="true" />,
          pill: 'text-brand-text bg-white/10 border-white/20',
          ringStroke: '#2979FF',
        };
    }
  };

  const verdict = renderVerdictBadge();
  const visibleFaces = hasActiveResult && status !== 'NO_FACE' ? Math.max(1, faceCount) : 0;

  return (
    <section
      id="demo"
      ref={containerRef}
      className="py-16 md:py-24 relative"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan mb-3">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <ScrambleText text="01 · LIVE DETECTION WORKSPACE" />
          </div>
          <h2 className="text-fluid-h2 text-brand-text">
            Test the vision model <span className="gradient-text">in one click.</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-brand-muted">
            Switch seamlessly between live webcam scanning and static photo analysis — every tensor stays inside your device memory.
          </p>
        </div>

        {/* Hidden File Picker */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/bmp"
          onChange={handleFileInputChange}
          className="hidden"
          aria-label="Upload an image for face mask detection"
        />

        {/* Snapshot Download Confirmation */}
        {snapshotToast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 glass-strong px-4 py-3 rounded-2xl flex items-center gap-2.5 text-sm text-brand-text border border-brand-ok/40 shadow-glow-safe"
          >
            <CheckCircle2 className="w-4 h-4 text-brand-ok" aria-hidden="true" />
            <span>Annotated snapshot downloaded</span>
          </div>
        )}

        {/* Main Liquid Glass Workspace Panel */}
        <div className={`liquid-glass p-4 sm:p-6 md:p-8 border transition-all duration-300 ${panelGlowBorder}`}>
          {/* Top Bar: Segmented Input Switch + Utility Controls + Privacy Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10">
            <div
              role="tablist"
              aria-label="Detection Input Mode"
              className="inline-flex items-center p-1 rounded-2xl bg-white/[0.04] border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'camera'}
                onClick={() => switchMode('camera')}
                className={`min-h-[44px] inline-flex items-center gap-2 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  mode === 'camera'
                    ? 'bg-gradient-to-r from-brand-cyan to-brand-blue text-[#070B14] shadow-glow-cyan'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Live Camera</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'upload'}
                onClick={() => switchMode('upload')}
                className={`min-h-[44px] inline-flex items-center gap-2 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  mode === 'upload'
                    ? 'bg-gradient-to-r from-brand-cyan to-brand-blue text-[#070B14] shadow-glow-cyan'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>Upload Image</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-ok">
                <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Processed on your device. Nothing is uploaded.</span>
              </div>

              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="btn-icon"
                title={soundEnabled ? 'Mute alert audio' : 'Enable alert audio'}
                aria-label={soundEnabled ? 'Mute alert audio' : 'Enable alert audio'}
                aria-pressed={soundEnabled}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-brand-cyan" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsMirrored(!isMirrored)}
                className={`btn-icon ${isMirrored ? '!border-brand-cyan/40 text-brand-cyan' : ''}`}
                title="Toggle Horizontal Mirror"
                aria-label="Toggle mirror view"
                aria-pressed={isMirrored}
              >
                <FlipHorizontal2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowHud(!showHud)}
                className={`btn-icon ${showHud ? '!border-brand-cyan/40 text-brand-cyan' : ''}`}
                title="Toggle Canvas HUD Box"
                aria-label="Toggle bounding box overlay"
                aria-pressed={showHud}
              >
                <ShieldCheck className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="btn-icon hidden sm:inline-flex"
                title="Toggle Fullscreen"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Grid: Left Media Viewport (7 Cols) + Right Telemetry Dashboard (5 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: Camera / Drop Zone / Canvas Overlay */}
            <div className="lg:col-span-7 space-y-4">
              <div
                onDragOver={mode === 'upload' ? handleDragOver : undefined}
                onDragLeave={mode === 'upload' ? handleDragLeave : undefined}
                onDrop={mode === 'upload' ? handleDrop : undefined}
                className={`relative aspect-[4/3] rounded-[24px] overflow-hidden border bg-[#060911] flex items-center justify-center transition-all duration-200 ${
                  isDragging
                    ? 'border-brand-cyan ring-4 ring-brand-cyan/20 scale-[1.01]'
                    : 'border-white/15'
                }`}
              >
                {/* Webcam Video Stream */}
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className={`w-full h-full object-contain bg-[#060911] ${isMirrored ? '-scale-x-100' : ''} ${
                    mode === 'camera' && isCameraActive ? 'block' : 'hidden'
                  }`}
                />

                {/* Static Image Preview */}
                {mode === 'upload' && sampleImageSrc && (
                  <img
                    src={sampleImageSrc}
                    alt="Uploaded photo preview"
                    className="w-full h-full object-contain bg-[#060911]"
                  />
                )}

                {/* Bounding Box & Rounded Corner-Bracket Canvas Overlay (Never CSS-mirrored; drawOverlay handles coordinates) */}
                <canvas
                  ref={canvasRef}
                  aria-hidden="true"
                  className={`absolute inset-0 w-full h-full pointer-events-none object-contain ${
                    (mode === 'camera' && isCameraActive) || (mode === 'upload' && sampleImageSrc) ? 'block' : 'hidden'
                  }`}
                />

                {/* Top Floating Video Status Indicator */}
                {mode === 'camera' && isCameraActive && (
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white">
                      <span className={`w-2 h-2 rounded-full ${isPaused ? 'bg-brand-warn' : 'bg-brand-ok animate-pulse'}`} />
                      {isPaused ? 'PAUSED' : 'LIVE CAMERA'} · {facingMode === 'user' ? 'FRONT' : 'BACK'}
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono text-brand-cyan">
                      {stats.currentFps > 0 ? `${stats.currentFps} FPS` : 'SCANNING'}
                    </span>
                  </div>
                )}

                {/* Upload Quick Floating Replace / Remove Bar */}
                {mode === 'upload' && sampleImageSrc && !isProcessingUpload && (
                  <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-secondary !min-h-[40px] !px-3 !text-xs !bg-black/75 !text-white"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Replace</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="btn-icon !min-w-[40px] !min-h-[40px] !bg-black/75 !text-white"
                      aria-label="Remove uploaded image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* IDLE STATE: Camera */}
                {mode === 'camera' && !isCameraActive && !isBusy && !cameraError && (
                  <div className="p-6 sm:p-8 text-center max-w-md space-y-5">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan shadow-glow-cyan">
                      <Camera className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-heading font-semibold text-lg text-brand-text">
                        Real-Time Webcam Mask Scanner
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-muted">
                        Grant camera access when prompted. Inference runs in local WebGL/canvas memory with zero video recording or uploads.
                      </p>
                    </div>
                    {cameraSupported ? (
                      <div className="flex flex-wrap justify-center gap-2.5">
                        <MagneticButton
                          type="button"
                          onClick={startLiveDetection}
                          className="btn-primary"
                        >
                          <Camera className="w-4 h-4" aria-hidden="true" />
                          <span>Start Live Camera</span>
                        </MagneticButton>
                        <button
                          type="button"
                          onClick={() => switchMode('upload')}
                          className="btn-secondary"
                        >
                          <Upload className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                          <span>Use Photo Instead</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-xs text-brand-warn font-mono">
                          Camera API unavailable in this browser. Switch to image upload below.
                        </p>
                        <button
                          type="button"
                          onClick={() => switchMode('upload')}
                          className="btn-primary"
                        >
                          Switch to Upload Image
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* IDLE STATE: Upload Drop Zone */}
                {mode === 'upload' && !sampleImageSrc && !isProcessingUpload && !uploadError && (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    aria-label="Drop an image here or browse from device"
                    className="w-full h-full flex flex-col items-center justify-center p-6 sm:p-8 text-center cursor-pointer border-2 border-dashed border-white/15 hover:border-brand-cyan/50 rounded-[24px] transition-colors"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan mb-4">
                      <Upload className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg text-brand-text mb-1.5">
                      {isDragging ? 'Release image to scan' : 'Drop an image or browse'}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-muted max-w-sm">
                      Supports PNG, JPG, and WebP up to 15 MB. Analyzed completely offline in your browser.
                    </p>
                    <span className="mt-4 btn-secondary text-xs">
                      Select Photo
                    </span>
                  </div>
                )}

                {/* LOADING / PERMISSION / SKELETON SCAN STATE */}
                {isBusy && (
                  <div className="absolute inset-0 z-30 bg-[#070B14]/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
                    {/* Scanning line sweep */}
                    <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent animate-scan" />

                    {/* Skeleton HUD Card */}
                    <div className="w-48 h-32 rounded-2xl border border-white/10 bg-white/[0.04] animate-pulse flex flex-col items-center justify-center gap-3 mb-4 p-4">
                      <div className="w-10 h-10 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 animate-ping" />
                      <div className="w-28 h-2 rounded-full bg-white/15" />
                    </div>

                    <p className="font-heading font-semibold text-sm sm:text-base text-brand-text">
                      {detectorState === 'requesting-permission'
                        ? 'Waiting for camera permission...'
                        : detectorState === 'loading-model'
                        ? 'Loading vision inference pipeline...'
                        : 'Scanning image tensors on-device...'}
                    </p>
                    <div className="mt-3 w-48 h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-violet animate-pulse" />
                    </div>
                  </div>
                )}

                {/* CAMERA PERMISSION / HARDWARE ERROR STATE */}
                {mode === 'camera' && (cameraError || detectorState === 'error') && !isCameraActive && !isBusy && (
                  <div role="alert" className="p-6 sm:p-8 text-center max-w-md space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-bad/15 border border-brand-bad/40 flex items-center justify-center text-brand-bad">
                      <CameraOff className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-heading font-semibold text-base sm:text-lg text-brand-text">
                        {cameraError?.message || 'Unable to start camera or load model'}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-muted">
                        {cameraError?.solution || 'Check camera access or switch to uploading a photo.'}
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      <button type="button" onClick={startLiveDetection} className="btn-primary text-xs">
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                        <span>Retry Camera</span>
                      </button>
                      <button type="button" onClick={() => switchMode('upload')} className="btn-secondary text-xs">
                        <Upload className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                        <span>Upload Image</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* UPLOAD VALIDATION / DECODE ERROR STATE */}
                {mode === 'upload' && uploadError && !isProcessingUpload && (
                  <div role="alert" className="p-6 sm:p-8 text-center max-w-md space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-bad/15 border border-brand-bad/40 flex items-center justify-center text-brand-bad">
                      <AlertCircle className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-heading font-semibold text-base sm:text-lg text-brand-text">
                        {uploadError.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-muted">{uploadError.detail}</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setUploadError(null);
                          fileInputRef.current?.click();
                        }}
                        className="btn-primary text-xs"
                      >
                        <Upload className="w-4 h-4" aria-hidden="true" />
                        <span>Try Another File</span>
                      </button>
                      <button type="button" onClick={handleClearImage} className="btn-secondary text-xs">
                        Reset
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Camera Controls Action Bar */}
              {mode === 'camera' && (
                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!isCameraActive ? (
                      <button
                        type="button"
                        onClick={startLiveDetection}
                        disabled={isBusy}
                        className="btn-primary text-xs"
                      >
                        <Camera className="w-4 h-4" aria-hidden="true" />
                        <span>Start Camera</span>
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={stopLiveDetection}
                          className="btn-secondary !border-brand-bad/40 !text-brand-bad text-xs"
                        >
                          <CameraOff className="w-4 h-4" aria-hidden="true" />
                          <span>Stop</span>
                        </button>
                        <button type="button" onClick={togglePause} className="btn-secondary text-xs">
                          {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                          <span>{isPaused ? 'Resume' : 'Pause'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={switchCamera}
                          className="btn-secondary text-xs"
                          title="Switch Front / Back Camera"
                        >
                          <RotateCcw className="w-4 h-4" aria-hidden="true" />
                          <span>Flip Camera</span>
                        </button>
                      </>
                    )}
                  </div>

                  {isCameraActive && (
                    <button
                      type="button"
                      onClick={handleSnapshot}
                      className="btn-secondary text-xs"
                    >
                      <Download className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                      <span>Snapshot</span>
                    </button>
                  )}
                </div>
              )}

              {/* Upload Controls Bar */}
              {mode === 'upload' && sampleImageSrc && (
                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => loadedImageRef.current && processSampleImage(loadedImageRef.current)}
                    disabled={isProcessingUpload}
                    className="btn-primary text-xs"
                  >
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    <span>Re-Scan Photo</span>
                  </button>
                  <button type="button" onClick={handleSnapshot} className="btn-secondary text-xs">
                    <Download className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                    <span>Download Annotated PNG</span>
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT: Side Dashboard (Confidence Ring, FPS, People, Mask Ratio, Last 10 Events) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Verdict + Animated Confidence Ring Card */}
              <LiquidCard className="p-5">
                <div className="flex items-center justify-between gap-4" aria-live="polite">
                  <div className="space-y-1.5 min-w-0">
                    <span className="text-[11px] font-mono text-brand-muted uppercase tracking-wider block">
                      REAL-TIME CLASSIFICATION
                    </span>
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs sm:text-sm font-mono font-bold ${verdict.pill}`}>
                      {verdict.icon}
                      <span>{verdict.label}</span>
                    </div>
                    <p className="text-xs text-brand-muted pt-1 leading-relaxed">
                      {verdict.hint}
                    </p>
                  </div>

                  {/* Animated SVG Confidence Ring */}
                  <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                      <circle
                        cx="40"
                        cy="40"
                        r={ringRadius}
                        stroke="rgba(255,255,255,0.09)"
                        strokeWidth="6"
                        fill="none"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r={ringRadius}
                        stroke={verdict.ringStroke}
                        strokeWidth="6"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="transition-[stroke-dashoffset,stroke] duration-300 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
                      <span className="text-sm font-bold text-brand-text tabular-nums">
                        {hasActiveResult && status !== 'NO_FACE' ? `${confPercent}%` : '--'}
                      </span>
                      <span className="text-[9px] text-brand-muted uppercase">CONF</span>
                    </div>
                  </div>
                </div>

                {/* Probability Score Bars */}
                <div className="mt-4 pt-4 border-t border-white/10 space-y-2.5 text-xs font-mono">
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-brand-ok font-semibold">Mask ON</span>
                      <span className="tabular-nums text-brand-text">{hasActiveResult ? `${maskScorePct}%` : '--'}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-ok transition-all duration-300"
                        style={{ width: `${hasActiveResult ? maskScorePct : 0}%` }}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-brand-bad font-semibold">No Mask</span>
                      <span className="tabular-nums text-brand-text">{hasActiveResult ? `${noMaskScorePct}%` : '--'}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-bad transition-all duration-300"
                        style={{ width: `${hasActiveResult ? noMaskScorePct : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </LiquidCard>

              {/* Live Metrics Strip: FPS, People Count, Mask/No-Mask Ratio */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="glass-subtle p-3.5 text-center">
                  <span className="text-[10px] font-mono text-brand-muted uppercase block">Live FPS</span>
                  <strong className="font-heading text-lg text-brand-cyan tabular-nums">
                    {stats.currentFps > 0 ? stats.currentFps : mode === 'upload' && sampleImageSrc ? '1×' : '0'}
                  </strong>
                </div>
                <div className="glass-subtle p-3.5 text-center">
                  <span className="text-[10px] font-mono text-brand-muted uppercase block">People</span>
                  <strong className="font-heading text-lg text-brand-text tabular-nums">
                    {visibleFaces}
                  </strong>
                </div>
                <div className="glass-subtle p-3.5 text-center">
                  <span className="text-[10px] font-mono text-brand-muted uppercase block">Mask Ratio</span>
                  <strong className="font-heading text-lg text-brand-ok tabular-nums">
                    {stats.framesAnalyzed > 0 ? `${stats.maskRatioPercent}%` : '--'}
                  </strong>
                </div>
              </div>

              {/* Mask vs No-Mask Ratio Bar */}
              <div className="glass-subtle p-4 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-brand-muted uppercase">Session Compliance Split</span>
                  <span className="text-brand-text tabular-nums">{stats.framesAnalyzed} scans</span>
                </div>
                <div className="h-2 rounded-full bg-brand-bad/40 overflow-hidden flex">
                  <div
                    className="h-full bg-brand-ok transition-all duration-300"
                    style={{ width: `${stats.framesAnalyzed > 0 ? stats.maskRatioPercent : 50}%` }}
                  />
                </div>
              </div>

              {/* Threshold + Telemetry Engine Info */}
              <div className="glass-subtle p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <label htmlFor="threshold-slider" className="text-brand-text flex items-center gap-1.5 font-semibold">
                    <Sliders className="w-3.5 h-3.5 text-brand-cyan" aria-hidden="true" />
                    <span>Confidence Threshold</span>
                  </label>
                  <span className="text-brand-cyan font-bold tabular-nums">{Math.round(threshold * 100)}%</span>
                </div>
                <input
                  id="threshold-slider"
                  type="range"
                  min={0.5}
                  max={0.95}
                  step={0.05}
                  value={threshold}
                  onChange={(e) => setThreshold(parseFloat(e.target.value))}
                  className="w-full accent-[#00E5FF] cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] font-mono text-brand-muted">
                  <span>Engine: {engineLabel}</span>
                  {telemetry && (
                    <button
                      type="button"
                      onClick={() => setShowTelemetry(!showTelemetry)}
                      className="text-brand-cyan hover:underline cursor-pointer"
                    >
                      {showTelemetry ? 'Hide Telemetry' : 'Inspect ROI'}
                    </button>
                  )}
                </div>
                {showTelemetry && telemetry && (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[11px] font-mono">
                    <div>Disparity: <strong className="text-brand-text">{telemetry.chromaticDisparity.toFixed(2)}</strong></div>
                    <div>Occlusion: <strong className="text-brand-text">{Math.round(telemetry.maskOcclusionScore * 100)}%</strong></div>
                  </div>
                )}
              </div>

              {/* Detection History Timeline (Last 10 Events) */}
              <div className="glass-subtle p-4 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-brand-text font-semibold flex items-center gap-1.5 uppercase">
                    <Clock className="w-3.5 h-3.5 text-brand-cyan" aria-hidden="true" />
                    <span>Detection History (Last 10)</span>
                  </span>
                  {historyEvents.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setHistoryEvents([])}
                      className="text-brand-muted hover:text-brand-text cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {historyEvents.length === 0 ? (
                  <p className="text-xs text-brand-muted py-2">
                    Recent detection events will stream here as frames are classified.
                  </p>
                ) : (
                  <ul className="space-y-1.5 max-h-40 overflow-y-auto pr-1 text-xs font-mono">
                    {historyEvents.map((ev) => (
                      <li
                        key={ev.id}
                        className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.07]"
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              ev.status === 'MASK_ON'
                                ? 'bg-brand-ok'
                                : ev.status === 'NO_MASK'
                                ? 'bg-brand-bad'
                                : 'bg-brand-warn'
                            }`}
                          />
                          <span className="text-brand-text font-semibold">
                            {ev.status === 'MASK_ON'
                              ? 'Mask ON ✓'
                              : ev.status === 'NO_MASK'
                              ? 'No Mask ✕'
                              : 'Improper Mask'}
                          </span>
                        </span>
                        <span className="text-brand-muted tabular-nums">
                          {ev.confidence}% · {ev.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
