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
  Image as ImageIcon,
  Crosshair,
  ShieldCheck,
  Maximize2,
  Minimize2,
  Sliders,
  UserX,
  Lock,
  Activity,
} from 'lucide-react';
import { useDetector } from '../detector/useDetector';

type InputMode = 'upload' | 'camera';

const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp'];

export const Detector: React.FC = () => {
  const {
    videoRef,
    canvasRef,
    detectorState,
    cameraError,
    isCameraActive,
    isPaused,
    facingMode,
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
    startLiveDetection,
    stopLiveDetection,
    resetToIdle,
    togglePause,
    switchCamera,
    processSampleImage,
    takeSnapshot,
  } = useDetector();

  const [mode, setMode] = useState<InputMode>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessingUpload, setIsProcessingUpload] = useState(false);
  const [uploadError, setUploadError] = useState<{ title: string; detail: string } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [snapshotToast, setSnapshotToast] = useState(false);
  const [showTelemetry, setShowTelemetry] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);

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
          detail: `"${file.name}" is not a supported image. Please upload a PNG, JPG, or WebP file.`,
        });
        return;
      }

      if (file.size > MAX_FILE_BYTES) {
        loadedImageRef.current = null;
        resetToIdle();
        setUploadError({
          title: 'File too large',
          detail: `"${file.name}" exceeds the 15 MB limit. Please choose a smaller image.`,
        });
        return;
      }

      setIsProcessingUpload(true);
      const reader = new FileReader();
      reader.onerror = () => {
        setIsProcessingUpload(false);
        setUploadError({
          title: 'Could not read file',
          detail: 'There was a problem reading this file from disk. Please try again.',
        });
      };
      reader.onload = (event) => {
        const src = event.target?.result;
        if (typeof src !== 'string') {
          setIsProcessingUpload(false);
          setUploadError({
            title: 'Invalid image data',
            detail: 'Please select another PNG, JPG, or WebP file.',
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
            detail: 'This image could not be decoded. Please upload another photo.',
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

  const handleReRunDetection = async () => {
    if (!loadedImageRef.current || isProcessingUpload) return;
    setIsProcessingUpload(true);
    try {
      await processSampleImage(loadedImageRef.current);
    } finally {
      setIsProcessingUpload(false);
    }
  };

  const handleClearImage = () => {
    setUploadError(null);
    setIsProcessingUpload(false);
    loadedImageRef.current = null;
    resetToIdle();
  };

  const handleSnapshot = () => {
    const url = takeSnapshot();
    if (url) {
      setSnapshotToast(true);
      setTimeout(() => setSnapshotToast(false), 3000);
    }
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  };

  const hasResult =
    detectorState === 'running' || detectorState === 'paused' || Boolean(sampleImageSrc);
  const isLoadingModel = detectorState === 'loading-model' || isProcessingUpload;

  const getResultPresentation = () => {
    if (isLoadingModel) {
      return {
        label: 'Analyzing image...',
        detail: 'Running local computer vision model inside your browser.',
        badgeStyle: 'bg-brand-primary/12 text-brand-primary border-brand-primary/30',
        icon: <RefreshCw className="w-5 h-5 animate-spin shrink-0" aria-hidden="true" />,
      };
    }

    if (!hasResult) {
      return {
        label: 'Ready to detect',
        detail:
          mode === 'upload'
            ? 'Drop an image or browse to classify face mask status.'
            : 'Start your camera to begin real-time on-device detection.',
        badgeStyle: 'glass-subtle text-brand-muted',
        icon: <Camera className="w-5 h-5 text-brand-muted shrink-0" aria-hidden="true" />,
      };
    }

    switch (status) {
      case 'MASK_ON':
        return {
          label: 'Mask detected',
          detail: `Protective mask verified at ${Math.round(confidence * 100)}% confidence.`,
          badgeStyle: 'bg-brand-safe/15 text-brand-safe border-brand-safe/40',
          icon: <CheckCircle2 className="w-5 h-5 text-brand-safe shrink-0" aria-hidden="true" />,
        };
      case 'NO_MASK':
        return {
          label: 'No mask',
          detail: `No mask detected (${Math.round(confidence * 100)}% confidence).`,
          badgeStyle: 'bg-brand-danger/15 text-brand-danger border-brand-danger/40',
          icon: <AlertCircle className="w-5 h-5 text-brand-danger shrink-0" aria-hidden="true" />,
        };
      case 'UNCERTAIN':
        return {
          label: 'Mask worn incorrectly / Low confidence',
          detail: `Confidence (${Math.round(confidence * 100)}%) is inconclusive. Center face in uniform light.`,
          badgeStyle: 'bg-brand-warn/15 text-brand-warn border-brand-warn/40',
          icon: <HelpCircle className="w-5 h-5 text-brand-warn shrink-0" aria-hidden="true" />,
        };
      case 'NO_FACE':
      default:
        return {
          label: 'No face detected',
          detail: 'Position a clear front-facing portrait within the frame.',
          badgeStyle: 'bg-brand-warn/15 text-brand-warn border-brand-warn/40',
          icon: <UserX className="w-5 h-5 text-brand-warn shrink-0" aria-hidden="true" />,
        };
    }
  };

  const resultView = getResultPresentation();
  const confidencePct = hasResult && status !== 'NO_FACE' ? Math.round(confidence * 100) : 0;

  return (
    <section id="demo" className="py-8 md:py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large Frosted Detection Workspace */}
        <div
          ref={containerRef}
          className={`glass p-4 sm:p-6 md:p-8 shadow-mibi-lg transition-all duration-300 ${
            isFullscreen ? 'fixed inset-0 z-50 rounded-none overflow-y-auto bg-brand-bg' : ''
          }`}
        >
          {/* Workspace Header + Segmented Control */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 mb-6 border-b border-brand-border">
            <div>
              <span className="text-caption font-mono font-semibold uppercase tracking-wider text-brand-primary block">
                Detection Workspace
              </span>
              <h2 className="text-fluid-h2 text-brand-text mt-0.5">
                Analyze a photo or live camera feed
              </h2>
            </div>

            {/* Segmented Mode Control (Upload / Camera) */}
            <div
              role="tablist"
              aria-label="Detection mode"
              className="inline-flex p-1 rounded-2xl glass-subtle self-start sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'upload'}
                onClick={() => switchMode('upload')}
                className={`min-h-[44px] px-4 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-all cursor-pointer ${
                  mode === 'upload'
                    ? 'bg-brand-primary text-white dark:text-[#070B14] font-semibold shadow-mibi-sm'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                <ImageIcon className="w-4 h-4" aria-hidden="true" />
                <span>Upload</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'camera'}
                onClick={() => switchMode('camera')}
                className={`min-h-[44px] px-4 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-all cursor-pointer ${
                  mode === 'camera'
                    ? 'bg-brand-primary text-white dark:text-[#070B14] font-semibold shadow-mibi-sm'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Camera</span>
              </button>
            </div>
          </div>

          {/* 2-Column Workspace Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: Media Stage & Controls (7 Columns) */}
            <div className="lg:col-span-7 space-y-4">
              {/* Stage Container */}
              <div
                onDragOver={(e) => {
                  if (mode === 'upload') {
                    e.preventDefault();
                    setIsDragging(true);
                  }
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  if (mode !== 'upload') return;
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleFile(file);
                }}
                className={`relative w-full aspect-[4/3] sm:aspect-video rounded-2xl overflow-hidden flex items-center justify-center border transition-all duration-200 ${
                  isDragging
                    ? 'border-brand-primary ring-2 ring-brand-primary/35 scale-[1.01] bg-brand-primary/5'
                    : 'border-brand-border bg-black/95'
                }`}
              >
                {/* Live Camera Video Element */}
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className={`absolute inset-0 w-full h-full object-cover ${
                    isCameraActive && !sampleImageSrc
                      ? 'opacity-100'
                      : 'opacity-0 pointer-events-none'
                  } ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
                />

                {/* Uploaded Image Preview */}
                {sampleImageSrc && (
                  <img
                    src={sampleImageSrc}
                    alt="Uploaded portrait preview for mask detection"
                    className="absolute inset-0 w-full h-full object-contain bg-black"
                  />
                )}

                {/* Real-time Canvas Annotation Overlay */}
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
                />

                {/* Live Camera Badge */}
                {isCameraActive && !sampleImageSrc && (
                  <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-[11px] font-mono text-white">
                    <span className="w-2 h-2 rounded-full bg-brand-safe" />
                    <span>LIVE</span>
                  </div>
                )}

                {/* UPLOAD: Preview Top-Right Replace & Remove Icon Controls */}
                {mode === 'upload' && sampleImageSrc && !isLoadingModel && (
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-icon bg-black/75 text-white border-white/20 hover:bg-black"
                      aria-label="Replace image"
                      title="Replace image"
                    >
                      <Upload className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="btn-icon bg-black/75 text-white border-white/20 hover:bg-brand-danger"
                      aria-label="Remove image"
                      title="Remove image"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {/* UPLOAD: Idle & Error Overlays */}
                {mode === 'upload' && !sampleImageSrc && !isLoadingModel && (
                  <div
                    tabIndex={0}
                    role="button"
                    aria-label="Drop an image here or press Enter to browse files"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className="relative z-20 w-full h-full flex flex-col items-center justify-center p-6 text-center bg-brand-surface/95 cursor-pointer"
                  >
                    {uploadError ? (
                      <>
                        <div className="w-12 h-12 rounded-2xl bg-brand-danger/12 border border-brand-danger/35 flex items-center justify-center text-brand-danger mb-3">
                          <AlertCircle className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h3 className="text-fluid-h3 text-brand-text mb-1">
                          {uploadError.title}
                        </h3>
                        <p className="text-caption text-brand-muted max-w-md mb-5">
                          {uploadError.detail}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef.current?.click();
                          }}
                          className="btn-primary"
                        >
                          <RefreshCw className="w-4 h-4" aria-hidden="true" />
                          <span>Retry upload</span>
                        </button>
                      </>
                    ) : (
                      <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl border-2 border-dashed border-brand-border hover:border-brand-primary/60 transition-colors">
                        <div className="w-12 h-12 rounded-2xl bg-brand-primary/12 border border-brand-primary/25 flex items-center justify-center text-brand-primary mx-auto mb-3">
                          <Upload className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h3 className="text-fluid-h3 text-brand-text mb-1">
                          Drop an image or browse
                        </h3>
                        <p className="text-caption text-brand-muted mb-5">
                          Accepted formats: PNG, JPG, WebP · Max size 15 MB
                        </p>
                        <span className="btn-primary">Choose Image</span>
                      </div>
                    )}
                  </div>
                )}

                {/* CAMERA: Idle & Browser Support Overlays */}
                {mode === 'camera' && detectorState === 'idle' && (
                  <div className="relative z-20 w-full h-full flex flex-col items-center justify-center p-6 text-center bg-brand-surface/95">
                    {!cameraSupported ? (
                      <>
                        <div className="w-12 h-12 rounded-2xl bg-brand-warn/12 border border-brand-warn/35 flex items-center justify-center text-brand-warn mb-3">
                          <CameraOff className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h3 className="text-fluid-h3 text-brand-text mb-1">
                          Camera not supported
                        </h3>
                        <p className="text-caption text-brand-muted max-w-md mb-5">
                          Your browser does not support live webcam capture. Upload a photo instead.
                        </p>
                        <button
                          type="button"
                          onClick={() => switchMode('upload')}
                          className="btn-primary"
                        >
                          <ImageIcon className="w-4 h-4" aria-hidden="true" />
                          <span>Switch to Upload</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-2xl bg-brand-primary/12 border border-brand-primary/25 flex items-center justify-center text-brand-primary mb-3">
                          <Camera className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h3 className="text-fluid-h3 text-brand-text mb-1">
                          Live webcam detection
                        </h3>
                        <p className="text-caption text-brand-muted max-w-sm mb-5">
                          Your browser will ask for camera access. Video frames are analyzed locally in memory and never uploaded.
                        </p>
                        <button
                          type="button"
                          onClick={startLiveDetection}
                          className="btn-primary"
                        >
                          <Camera className="w-4 h-4" aria-hidden="true" />
                          <span>Start Camera</span>
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* REQUESTING PERMISSION STATE */}
                {detectorState === 'requesting-permission' && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-brand-surface/95">
                    <RefreshCw className="w-8 h-8 text-brand-primary animate-spin mb-3" aria-hidden="true" />
                    <h3 className="text-fluid-h3 text-brand-text mb-1">
                      Requesting camera permission...
                    </h3>
                    <p className="text-caption text-brand-muted max-w-xs">
                      Click &ldquo;Allow&rdquo; in your browser permission prompt to start live detection.
                    </p>
                  </div>
                )}

                {/* MODEL LOADING / PROCESSING SKELETON & PROGRESS */}
                {isLoadingModel && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-brand-surface/92">
                    <div className="w-full max-w-xs space-y-3">
                      <RefreshCw className="w-8 h-8 text-brand-primary animate-spin mx-auto" aria-hidden="true" />
                      <h3 className="text-fluid-h3 text-brand-text">
                        {isProcessingUpload ? 'Analyzing image...' : 'Loading detection model...'}
                      </h3>
                      <div className="w-full h-1.5 rounded-full bg-brand-surface-2 overflow-hidden">
                        <div className="h-full w-2/3 rounded-full bg-brand-primary animate-pulse" />
                      </div>
                      <p className="text-caption text-brand-muted">
                        Initializing local TensorFlow.js & facial ROI analyzer
                      </p>
                    </div>
                  </div>
                )}

                {/* CAMERA / MODEL ERROR STATE */}
                {detectorState === 'error' && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-5 text-center bg-brand-surface/95 overflow-y-auto">
                    <div className="w-12 h-12 rounded-2xl bg-brand-danger/12 border border-brand-danger/35 flex items-center justify-center text-brand-danger mb-3 shrink-0">
                      <AlertCircle className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-fluid-h3 text-brand-text mb-1">
                      {cameraError ? cameraError.message : 'Unable to start detection'}
                    </h3>
                    <p className="text-caption text-brand-muted max-w-md mb-4">
                      {cameraError?.solution || 'Check permissions or try uploading a photo instead.'}
                    </p>

                    {cameraError?.type === 'PERMISSION_DENIED' && (
                      <div className="w-full max-w-md glass-subtle p-3.5 mb-4 text-left text-caption text-brand-muted space-y-1">
                        <div className="font-semibold text-brand-text">How to enable camera access:</div>
                        <p>
                          Click the site lock/camera icon in your address bar, allow Camera access, and click Retry below.
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      {cameraSupported && (
                        <button
                          type="button"
                          onClick={startLiveDetection}
                          className="btn-primary"
                        >
                          <RefreshCw className="w-4 h-4" aria-hidden="true" />
                          <span>Retry Camera</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => switchMode('upload')}
                        className="btn-secondary"
                      >
                        <ImageIcon className="w-4 h-4" aria-hidden="true" />
                        <span>Upload Image</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* PAUSED INDICATOR */}
                {detectorState === 'paused' && (
                  <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-black/80 border border-white/15 text-brand-warn font-mono text-xs inline-flex items-center gap-1.5">
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Paused</span>
                  </div>
                )}
              </div>

              {/* Hidden File Picker */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/*"
                onChange={handleFileInputChange}
                className="hidden"
                aria-label="Upload photo for face mask detection"
              />

              {/* Action Controls Bar */}
              <div className="p-3 sm:p-4 glass-subtle flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {mode === 'upload' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isLoadingModel}
                        className="btn-secondary"
                      >
                        <Upload className="w-4 h-4" aria-hidden="true" />
                        <span>{sampleImageSrc ? 'Replace' : 'Browse'}</span>
                      </button>

                      {sampleImageSrc && (
                        <>
                          <button
                            type="button"
                            onClick={handleReRunDetection}
                            disabled={isLoadingModel}
                            className="btn-primary"
                          >
                            {isLoadingModel ? (
                              <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                            ) : (
                              <Crosshair className="w-4 h-4" aria-hidden="true" />
                            )}
                            <span>{isLoadingModel ? 'Detecting...' : 'Re-detect'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleClearImage}
                            disabled={isLoadingModel}
                            className="btn-icon"
                            aria-label="Clear image"
                            title="Clear image"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </>
                  ) : detectorState === 'running' || detectorState === 'paused' ? (
                    <>
                      <button
                        type="button"
                        onClick={stopLiveDetection}
                        className="min-h-[44px] px-4 rounded-2xl bg-brand-danger text-white font-semibold text-sm inline-flex items-center gap-2 hover:brightness-110 transition-all cursor-pointer"
                      >
                        <CameraOff className="w-4 h-4" aria-hidden="true" />
                        <span>Stop</span>
                      </button>

                      <button
                        type="button"
                        onClick={togglePause}
                        className="btn-icon"
                        aria-label={isPaused ? 'Resume live detection' : 'Pause live detection'}
                        title={isPaused ? 'Resume' : 'Pause'}
                      >
                        {isPaused ? (
                          <Play className="w-4 h-4 text-brand-safe" aria-hidden="true" />
                        ) : (
                          <Pause className="w-4 h-4 text-brand-warn" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={switchCamera}
                        className="btn-icon"
                        aria-label="Switch camera"
                        title="Switch camera (front/back)"
                      >
                        <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    cameraSupported && (
                      <button
                        type="button"
                        onClick={startLiveDetection}
                        disabled={detectorState === 'requesting-permission' || detectorState === 'loading-model'}
                        className="btn-primary"
                      >
                        <Camera className="w-4 h-4" aria-hidden="true" />
                        <span>Start Camera</span>
                      </button>
                    )
                  )}

                  {/* Utility Icon Controls */}
                  <button
                    type="button"
                    onClick={() => setShowHud(!showHud)}
                    aria-pressed={showHud}
                    aria-label={showHud ? 'Hide bounding box HUD' : 'Show bounding box HUD'}
                    title="Toggle bounding box overlay HUD"
                    className={`btn-icon ${
                      showHud ? 'border-brand-primary text-brand-primary' : 'text-brand-muted'
                    }`}
                  >
                    <Crosshair className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {mode === 'camera' && (
                    <button
                      type="button"
                      onClick={() => setSoundEnabled(!soundEnabled)}
                      aria-pressed={soundEnabled}
                      aria-label={soundEnabled ? 'Mute alert sound' : 'Enable alert sound'}
                      title="Toggle audio chime"
                      className={`btn-icon ${
                        soundEnabled ? 'border-brand-primary text-brand-primary' : 'text-brand-muted'
                      }`}
                    >
                      {soundEnabled ? (
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <VolumeX className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  )}

                  {hasResult && (
                    <button
                      type="button"
                      onClick={handleSnapshot}
                      className="btn-icon"
                      aria-label="Capture and download snapshot"
                      title="Capture snapshot"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="btn-icon"
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen kiosk view'}
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Threshold Slider */}
                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <label
                    htmlFor="sensitivity-threshold"
                    className="inline-flex items-center gap-1.5 text-caption font-medium text-brand-muted"
                  >
                    <Sliders className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                    <span>Sensitivity</span>
                  </label>
                  <input
                    id="sensitivity-threshold"
                    type="range"
                    min="0.50"
                    max="0.95"
                    step="0.05"
                    value={threshold}
                    onChange={(e) => setThreshold(parseFloat(e.target.value))}
                    className="flex-1 sm:w-28 accent-brand-primary cursor-pointer min-h-[44px]"
                  />
                  <span className="font-mono text-xs font-semibold text-brand-text w-10 text-right">
                    {Math.round(threshold * 100)}%
                  </span>
                </div>
              </div>

              {snapshotToast && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-brand-safe/15 border border-brand-safe/40 text-brand-safe text-xs font-medium flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Annotated snapshot saved locally.</span>
                </div>
              )}
            </div>

            {/* RIGHT: Glass Result Panel (5 Columns, stacks below on mobile) */}
            <aside className="lg:col-span-5 glass-subtle p-5 sm:p-6 space-y-5" aria-label="Detection Results">
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <h3 className="text-fluid-h3 text-brand-text">Result</h3>
                <span className="font-mono text-[11px] text-brand-muted">
                  {hasResult
                    ? isSimulated && !isCameraActive && !sampleImageSrc
                      ? 'Fallback mode'
                      : 'On-device pipeline'
                    : 'Idle'}
                </span>
              </div>

              {/* Screen-reader live region with explicit Status Badge (Icon + Text) */}
              <div
                aria-live="polite"
                className={`p-4 rounded-2xl border flex items-start gap-3 transition-colors ${resultView.badgeStyle}`}
              >
                {resultView.icon}
                <div>
                  <div className="font-semibold text-sm">{resultView.label}</div>
                  <p className="text-caption mt-0.5 opacity-90">{resultView.detail}</p>
                </div>
              </div>

              {/* No-face / Retry recovery action */}
              {hasResult && status === 'NO_FACE' && (
                <button
                  type="button"
                  onClick={mode === 'upload' ? handleClearImage : resetToIdle}
                  className="w-full btn-secondary"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>{mode === 'upload' ? 'Try another photo' : 'Reset camera'}</span>
                </button>
              )}

              {/* Refined Confidence Bar + Breakdown */}
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <span className="text-caption text-brand-muted">Overall confidence</span>
                  <strong className="text-2xl font-bold font-mono text-brand-text">
                    {hasResult && status !== 'NO_FACE' ? `${confidencePct}%` : '—'}
                  </strong>
                </div>

                {/* Mask vs No Mask Probability Bars */}
                <div className="space-y-3 pt-1">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className="text-brand-safe font-semibold inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Mask detected
                      </span>
                      <span className="text-brand-text font-semibold">
                        {hasResult && status !== 'NO_FACE' ? `${Math.round(rawMaskScore * 100)}%` : '0%'}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-brand-surface overflow-hidden border border-brand-border">
                      <div
                        className="h-full bg-brand-safe transition-all duration-200"
                        style={{
                          width: `${hasResult && status !== 'NO_FACE' ? Math.round(rawMaskScore * 100) : 0}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className="text-brand-danger font-semibold inline-flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        No mask
                      </span>
                      <span className="text-brand-text font-semibold">
                        {hasResult && status !== 'NO_FACE' ? `${Math.round(rawNoMaskScore * 100)}%` : '0%'}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-brand-surface overflow-hidden border border-brand-border">
                      <div
                        className="h-full bg-brand-danger transition-all duration-200"
                        style={{
                          width: `${hasResult && status !== 'NO_FACE' ? Math.round(rawNoMaskScore * 100) : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional Diagnostics Toggle (Real telemetry when active) */}
              {hasResult && telemetry && (
                <div className="pt-3 border-t border-brand-border">
                  <button
                    type="button"
                    onClick={() => setShowTelemetry(!showTelemetry)}
                    aria-expanded={showTelemetry}
                    className="w-full min-h-[44px] flex items-center justify-between text-xs font-mono text-brand-muted hover:text-brand-text cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                      Biometric telemetry
                    </span>
                    <span>{showTelemetry ? 'Hide' : 'Show'}</span>
                  </button>

                  {showTelemetry && (
                    <div className="mt-2 space-y-2 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-brand-muted">Airway occlusion</span>
                        <span className="text-brand-text font-semibold">
                          {Math.round(telemetry.maskOcclusionScore * 100)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-brand-muted">Lighting</span>
                        <span className="text-brand-text">{telemetry.lightingQuality}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-brand-muted shrink-0">FPS / Frames</span>
                        <span className="text-brand-text">
                          {isCameraActive ? `${stats.currentFps || 15} FPS` : 'Static'} · {stats.framesAnalyzed}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-brand-muted shrink-0">Note</span>
                        <span className="text-right text-brand-text">{telemetry.decisionReason}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Honest Privacy & Scope Note */}
              <div className="pt-3 border-t border-brand-border space-y-2 text-caption text-brand-muted">
                <div className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    100% client-side execution. Uploaded photos and camera video are analyzed in browser memory and never stored or sent to a server.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-brand-muted shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    Educational AI capstone prototype; results depend on lighting and angle.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};
