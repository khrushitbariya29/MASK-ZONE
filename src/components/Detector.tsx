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
  ScanFace,
  Image as ImageIcon,
  Crosshair,
  ShieldCheck,
  UserX,
} from 'lucide-react';
import { useDetector } from '../detector/useDetector';

type InputTab = 'upload' | 'camera';

const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp'];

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
    sampleImageSrc,
    showHud,
    setShowHud,
    telemetry,
    modelStatus,
    modelProgress,
    retryLoadModel,
    startLiveDetection,
    stopLiveDetection,
    resetToIdle,
    togglePause,
    switchCamera,
    processSampleImage,
    takeSnapshot,
  } = useDetector();

  const [activeTab, setActiveTab] = useState<InputTab>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [snapshotToast, setSnapshotToast] = useState(false);
  const [cameraSupported, setCameraSupported] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const supported =
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    setCameraSupported(supported);
  }, []);

  const handleTabChange = (nextTab: InputTab) => {
    if (nextTab === activeTab) return;
    setUploadError(null);
    if (nextTab === 'upload') {
      stopLiveDetection();
    } else {
      resetToIdle();
      loadedImageRef.current = null;
    }
    setActiveTab(nextTab);
  };

  const handleFile = useCallback(
    (file: File) => {
      setUploadError(null);
      const isValidMime =
        ALLOWED_IMAGE_TYPES.includes(file.type) ||
        /\.(png|jpe?g|webp|gif|bmp)$/i.test(file.name);

      if (!isValidMime) {
        resetToIdle();
        loadedImageRef.current = null;
        setUploadError(
          `Unsupported file "${file.name}". Please upload a valid PNG, JPG, or WebP image.`
        );
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => {
        setUploadError('Unable to read the selected file. Please try another image.');
      };
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result !== 'string') {
          setUploadError('Invalid image data. Please select another file.');
          return;
        }
        const img = new Image();
        img.onerror = () => {
          resetToIdle();
          loadedImageRef.current = null;
          setUploadError(
            'Could not decode this file as an image. Please upload a PNG, JPG, or WebP photo.'
          );
        };
        img.onload = () => {
          loadedImageRef.current = img;
          processSampleImage(img);
        };
        img.src = result;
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

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleClear = () => {
    setUploadError(null);
    loadedImageRef.current = null;
    resetToIdle();
  };

  const handleReDetect = () => {
    if (loadedImageRef.current) {
      processSampleImage(loadedImageRef.current);
    }
  };

  const handleSnapshot = () => {
    const url = takeSnapshot();
    if (url) {
      setSnapshotToast(true);
      setTimeout(() => setSnapshotToast(false), 3000);
    }
  };

  const hasResult =
    detectorState === 'running' || detectorState === 'paused' || Boolean(sampleImageSrc);
  const facesDetected = hasResult && status !== 'NO_FACE' ? 1 : 0;

  const getStatusMeta = () => {
    if (!hasResult) {
      return {
        label: 'Awaiting input',
        desc:
          activeTab === 'upload'
            ? 'Upload a photo to detect face mask status.'
            : 'Start your camera to begin real-time detection.',
        badgeClass: 'bg-brand-surface-2 text-brand-muted border-brand-border',
        icon: <ScanFace className="w-5 h-5 text-brand-muted shrink-0" aria-hidden="true" />,
      };
    }

    switch (status) {
      case 'MASK_ON':
        return {
          label: 'MASK ON',
          desc: `Mask detected with ${Math.round(confidence * 100)}% confidence.`,
          badgeClass: 'bg-brand-safe/15 text-brand-safe border-brand-safe/40',
          icon: <CheckCircle2 className="w-5 h-5 text-brand-safe shrink-0" aria-hidden="true" />,
        };
      case 'NO_MASK':
        return {
          label: 'NO MASK',
          desc: `No mask detected (${Math.round(confidence * 100)}% confidence).`,
          badgeClass: 'bg-brand-danger/15 text-brand-danger border-brand-danger/40',
          icon: <AlertCircle className="w-5 h-5 text-brand-danger shrink-0" aria-hidden="true" />,
        };
      case 'UNCERTAIN':
        return {
          label: 'LOW CONFIDENCE',
          desc: `Score (${Math.round(confidence * 100)}%) is below your ${Math.round(threshold * 100)}% threshold. Improve lighting or face the lens directly.`,
          badgeClass: 'bg-brand-warn/15 text-brand-warn border-brand-warn/40',
          icon: <HelpCircle className="w-5 h-5 text-brand-warn shrink-0" aria-hidden="true" />,
        };
      case 'NO_FACE':
      default:
        return {
          label: 'NO FACE FOUND',
          desc: 'No clear face was found in the frame. Center a front-facing portrait with good lighting.',
          badgeClass: 'bg-brand-warn/15 text-brand-warn border-brand-warn/40',
          icon: <UserX className="w-5 h-5 text-brand-warn shrink-0" aria-hidden="true" />,
        };
    }
  };

  const statusMeta = getStatusMeta();

  return (
    <section id="detect" className="py-10 sm:py-12 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar: Segmented Input Switch + Model Status */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-primary">
              Interactive Mask Detector
            </p>
            <h2 className="text-fluid-h2 text-brand-text mt-1">
              Test with an image or live camera
            </h2>
          </div>

          {/* Segmented Control */}
          <div
            className="inline-flex p-1 rounded-2xl bg-brand-surface border border-brand-border self-start sm:self-auto"
            role="tablist"
            aria-label="Detection input mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'upload'}
              onClick={() => handleTabChange('upload')}
              className={`min-h-[44px] px-4 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                activeTab === 'upload'
                  ? 'bg-brand-primary text-brand-on-primary font-semibold'
                  : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              <ImageIcon className="w-4 h-4" aria-hidden="true" />
              <span>Upload Image</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'camera'}
              onClick={() => handleTabChange('camera')}
              className={`min-h-[44px] px-4 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                activeTab === 'camera'
                  ? 'bg-brand-primary text-brand-on-primary font-semibold'
                  : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>Live Camera</span>
            </button>
          </div>
        </div>

        {/* Non-blocking Model Status & Progress Bar */}
        <div
          className="mb-5 p-3 sm:px-4 rounded-2xl bg-brand-surface border border-brand-border flex flex-wrap items-center justify-between gap-3 text-xs"
          aria-live="polite"
        >
          <div className="flex items-center gap-2.5">
            {modelStatus === 'loading' && (
              <>
                <RefreshCw className="w-4 h-4 text-brand-primary animate-spin shrink-0" aria-hidden="true" />
                <span className="text-brand-text font-medium">
                  Loading on-device detection engine ({modelProgress}%)...
                </span>
              </>
            )}
            {modelStatus === 'ready-tfjs' && (
              <>
                <CheckCircle2 className="w-4 h-4 text-brand-safe shrink-0" aria-hidden="true" />
                <span className="text-brand-text font-medium">
                  TensorFlow.js model loaded on-device
                </span>
              </>
            )}
            {modelStatus === 'ready-cv' && (
              <>
                <ShieldCheck className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                <span className="text-brand-text font-medium">
                  On-device CV pixel analyzer ready
                </span>
                <span className="text-brand-muted hidden md:inline">
                  · Local TF.js weights not present in /model/; running real-time facial ROI analysis in browser
                </span>
              </>
            )}
            {modelStatus === 'error' && (
              <>
                <AlertCircle className="w-4 h-4 text-brand-danger shrink-0" aria-hidden="true" />
                <span className="text-brand-danger font-medium">
                  Failed to initialize detection engine.
                </span>
                <button
                  type="button"
                  onClick={retryLoadModel}
                  className="underline font-semibold text-brand-primary hover:opacity-80 cursor-pointer"
                >
                  Retry Load
                </button>
              </>
            )}
          </div>

          {modelStatus === 'loading' ? (
            <div className="w-32 h-1.5 rounded-full bg-brand-surface-2 overflow-hidden">
              <div
                className="h-full bg-brand-primary transition-all duration-200"
                style={{ width: `${modelProgress}%` }}
              />
            </div>
          ) : (
            <span className="font-mono text-brand-muted">
              100% client-side · No data sent
            </span>
          )}
        </div>

        {/* Main 2-Column Workspace: Media Left (7 cols), Result Right (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Media Stage & Controls */}
          <div className="lg:col-span-7 card p-4 sm:p-5 space-y-4">
            {/* Viewport Box (maintains crisp 4:3 / 16:9 ratio, no clipping) */}
            <div
              onDragOver={(e) => {
                if (activeTab === 'upload') {
                  e.preventDefault();
                  setIsDragging(true);
                }
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={activeTab === 'upload' ? handleDrop : undefined}
              className={`relative w-full aspect-[4/3] sm:aspect-video rounded-2xl overflow-hidden flex items-center justify-center border transition-colors ${
                isDragging
                  ? 'border-brand-primary bg-brand-primary/5 border-dashed'
                  : 'border-brand-border bg-black'
              }`}
            >
              {/* Video element (kept mounted for camera ref binding) */}
              <video
                ref={videoRef}
                playsInline
                muted
                className={`absolute inset-0 w-full h-full object-cover ${
                  isCameraActive && !sampleImageSrc ? 'opacity-100' : 'opacity-0 pointer-events-none'
                } ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
              />

              {/* Uploaded image preview */}
              {sampleImageSrc && (
                <img
                  src={sampleImageSrc}
                  alt="Uploaded image preview for mask detection"
                  className="absolute inset-0 w-full h-full object-contain bg-black"
                />
              )}

              {/* Bounding box canvas overlay */}
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
              />

              {/* UPLOAD TAB: Empty or Error States */}
              {activeTab === 'upload' && !sampleImageSrc && (
                <div className="relative z-20 w-full h-full flex flex-col items-center justify-center p-6 text-center bg-brand-surface-2/85">
                  {uploadError ? (
                    <>
                      <div className="w-12 h-12 rounded-full bg-brand-danger/15 border border-brand-danger/40 flex items-center justify-center text-brand-danger mb-3">
                        <AlertCircle className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-base sm:text-lg text-brand-text mb-1">
                        Invalid Image File
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-muted max-w-md mb-5">
                        {uploadError}
                      </p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="btn-primary"
                      >
                        <Upload className="w-4 h-4" aria-hidden="true" />
                        <span>Choose a valid image</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center text-brand-primary mb-3">
                        <Upload className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-base sm:text-lg text-brand-text mb-1">
                        Drag & drop a photo here
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-muted max-w-sm mb-5">
                        Supports PNG, JPG, and WebP. Detection runs instantly inside your browser.
                      </p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="btn-primary"
                      >
                        <Upload className="w-4 h-4" aria-hidden="true" />
                        <span>Choose Image</span>
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* CAMERA TAB: Idle / Unsupported / Requesting / Loading / Error States */}
              {activeTab === 'camera' && detectorState === 'idle' && (
                <div className="relative z-20 w-full h-full flex flex-col items-center justify-center p-6 text-center bg-brand-surface-2/90">
                  {!cameraSupported ? (
                    <>
                      <div className="w-12 h-12 rounded-full bg-brand-warn/15 border border-brand-warn/40 flex items-center justify-center text-brand-warn mb-3">
                        <CameraOff className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-base sm:text-lg text-brand-text mb-1">
                        Browser Camera Not Supported
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-muted max-w-md mb-5">
                        This browser or context does not expose the MediaDevices camera API. You can still upload a photo for detection.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleTabChange('upload')}
                        className="btn-primary"
                      >
                        <ImageIcon className="w-4 h-4" aria-hidden="true" />
                        <span>Switch to Upload Image</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center text-brand-primary mb-3">
                        <Camera className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-base sm:text-lg text-brand-text mb-1">
                        Live Camera Ready
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-muted max-w-sm mb-5">
                        Allow webcam access when prompted. Frames are analyzed locally and never leave your device.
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

              {detectorState === 'requesting-permission' && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-brand-surface/95">
                  <RefreshCw className="w-8 h-8 text-brand-primary animate-spin mb-3" aria-hidden="true" />
                  <h3 className="font-semibold text-base text-brand-text mb-1">
                    Waiting for camera permission...
                  </h3>
                  <p className="text-xs text-brand-muted max-w-xs">
                    Click &ldquo;Allow&rdquo; in your browser permission prompt.
                  </p>
                </div>
              )}

              {detectorState === 'loading-model' && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-brand-surface/95">
                  <RefreshCw className="w-8 h-8 text-brand-primary animate-spin mb-3" aria-hidden="true" />
                  <h3 className="font-semibold text-base text-brand-text mb-1">
                    Preparing detection engine...
                  </h3>
                  <p className="text-xs text-brand-muted max-w-xs">
                    Initializing frame analyzer ({modelProgress}%).
                  </p>
                </div>
              )}

              {detectorState === 'error' && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-5 text-center bg-brand-surface/95 overflow-y-auto">
                  <div className="w-11 h-11 rounded-full bg-brand-danger/15 border border-brand-danger/40 flex items-center justify-center text-brand-danger mb-3 shrink-0">
                    <AlertCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-base text-brand-text mb-1">
                    {cameraError ? cameraError.message : 'Unable to start detection'}
                  </h3>
                  <p className="text-xs text-brand-muted max-w-md mb-4">
                    {cameraError?.solution || 'Check camera permissions or upload a photo instead.'}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {activeTab === 'camera' && cameraSupported && (
                      <button
                        type="button"
                        onClick={startLiveDetection}
                        className="btn-primary"
                      >
                        <RefreshCw className="w-4 h-4" aria-hidden="true" />
                        <span>Try Camera Again</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleTabChange('upload')}
                      className="btn-secondary"
                    >
                      <ImageIcon className="w-4 h-4" aria-hidden="true" />
                      <span>Upload Image Instead</span>
                    </button>
                  </div>
                </div>
              )}

              {detectorState === 'paused' && (
                <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-lg bg-black/80 border border-brand-border text-brand-warn font-mono text-xs inline-flex items-center gap-1.5">
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Paused</span>
                </div>
              )}
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/*"
              onChange={handleFileInputChange}
              className="hidden"
              aria-label="Upload an image for mask detection"
            />

            {/* Primary Controls Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                {activeTab === 'upload' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-secondary"
                    >
                      <Upload className="w-4 h-4" aria-hidden="true" />
                      <span>{sampleImageSrc ? 'Replace Photo' : 'Choose Image'}</span>
                    </button>

                    {sampleImageSrc && (
                      <>
                        <button
                          type="button"
                          onClick={handleReDetect}
                          className="btn-primary"
                        >
                          <ScanFace className="w-4 h-4" aria-hidden="true" />
                          <span>Detect</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleClear}
                          className="btn-secondary"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                          <span>Clear</span>
                        </button>
                      </>
                    )}
                  </>
                ) : detectorState === 'running' || detectorState === 'paused' ? (
                  <>
                    <button
                      type="button"
                      onClick={stopLiveDetection}
                      className="min-h-[44px] px-4 rounded-xl bg-brand-danger text-white text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <CameraOff className="w-4 h-4" aria-hidden="true" />
                      <span>Stop</span>
                    </button>

                    <button
                      type="button"
                      onClick={togglePause}
                      className="btn-secondary"
                      aria-label={isPaused ? 'Resume camera detection' : 'Pause camera detection'}
                    >
                      {isPaused ? (
                        <>
                          <Play className="w-4 h-4 text-brand-safe" aria-hidden="true" />
                          <span>Resume</span>
                        </>
                      ) : (
                        <>
                          <Pause className="w-4 h-4 text-brand-warn" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={switchCamera}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:border-brand-primary cursor-pointer"
                      aria-label="Switch front or back camera"
                      title="Switch camera"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  cameraSupported && (
                    <button
                      type="button"
                      onClick={startLiveDetection}
                      className="btn-primary"
                    >
                      <Camera className="w-4 h-4" aria-hidden="true" />
                      <span>Start Camera</span>
                    </button>
                  )
                )}

                {/* Common Utility Toggles */}
                <button
                  type="button"
                  onClick={() => setShowHud(!showHud)}
                  className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                    showHud
                      ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                      : 'border-brand-border bg-brand-surface text-brand-muted hover:text-brand-text'
                  }`}
                  aria-label={showHud ? 'Hide bounding box overlay details' : 'Show bounding box overlay details'}
                  aria-pressed={showHud}
                  title="Toggle overlay HUD"
                >
                  <Crosshair className="w-4 h-4" aria-hidden="true" />
                </button>

                {activeTab === 'camera' && (
                  <button
                    type="button"
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                      soundEnabled
                        ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                        : 'border-brand-border bg-brand-surface text-brand-muted hover:text-brand-text'
                    }`}
                    aria-label={soundEnabled ? 'Mute alert chime' : 'Enable alert chime'}
                    aria-pressed={soundEnabled}
                    title="Toggle audio chime"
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
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:border-brand-primary transition-colors cursor-pointer"
                    aria-label="Download annotated snapshot"
                    title="Download snapshot"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Confidence Threshold Slider */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <label
                  htmlFor="confidence-threshold"
                  className="text-xs font-medium text-brand-muted whitespace-nowrap"
                >
                  Threshold:
                </label>
                <input
                  id="confidence-threshold"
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
                className="p-3 rounded-xl bg-brand-safe/10 border border-brand-safe/40 text-brand-safe text-xs font-medium flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Annotated snapshot saved to your downloads folder.</span>
              </div>
            )}
          </div>

          {/* RIGHT: Result & Diagnostics Panel */}
          <aside className="lg:col-span-5 card p-5 sm:p-6 space-y-5" aria-label="Detection Results">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <h3 className="font-bold text-base text-brand-text">Detection Result</h3>
              {hasResult && (
                <span className="text-xs font-mono text-brand-muted">
                  Faces: <strong className="text-brand-text">{facesDetected}</strong>
                </span>
              )}
            </div>

            {/* Primary Status Badge (Never colour alone: icon + text + label) */}
            <div
              className={`p-4 rounded-2xl border flex items-start gap-3 ${statusMeta.badgeClass}`}
              aria-live="polite"
            >
              {statusMeta.icon}
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wide">
                  {statusMeta.label}
                </div>
                <p className="text-xs sm:text-sm mt-1 opacity-95">
                  {statusMeta.desc}
                </p>
              </div>
            </div>

            {/* No-Face Recovery Action */}
            {hasResult && status === 'NO_FACE' && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={activeTab === 'upload' ? handleClear : resetToIdle}
                  className="btn-secondary w-full"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {activeTab === 'upload'
                      ? 'Clear & Upload Clearer Photo'
                      : 'Reset Camera Frame'}
                  </span>
                </button>
              </div>
            )}

            {/* Key Summary Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-brand-surface-2/60 border border-brand-border">
                <span className="text-[11px] text-brand-muted block">Confidence</span>
                <strong className="text-lg font-bold font-mono text-brand-text">
                  {hasResult && status !== 'NO_FACE' ? `${Math.round(confidence * 100)}%` : '—'}
                </strong>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/60 border border-brand-border">
                <span className="text-[11px] text-brand-muted block">Faces</span>
                <strong className="text-lg font-bold font-mono text-brand-text">
                  {hasResult ? facesDetected : '—'}
                </strong>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/60 border border-brand-border">
                <span className="text-[11px] text-brand-muted block">FPS</span>
                <strong className="text-lg font-bold font-mono text-brand-text">
                  {isCameraActive ? stats.currentFps || 15 : '—'}
                </strong>
              </div>
            </div>

            {/* Class Probabilities */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-brand-safe font-semibold inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    With Mask
                  </span>
                  <span className="text-brand-text font-semibold">
                    {hasResult && status !== 'NO_FACE' ? `${Math.round(rawMaskScore * 100)}%` : '0%'}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-brand-surface-2 overflow-hidden">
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
                    Without Mask
                  </span>
                  <span className="text-brand-text font-semibold">
                    {hasResult && status !== 'NO_FACE' ? `${Math.round(rawNoMaskScore * 100)}%` : '0%'}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-brand-surface-2 overflow-hidden">
                  <div
                    className="h-full bg-brand-danger transition-all duration-200"
                    style={{
                      width: `${hasResult && status !== 'NO_FACE' ? Math.round(rawNoMaskScore * 100) : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Real-Time Analysis Details (Only when real telemetry exists) */}
            {hasResult && telemetry && status !== 'NO_FACE' && (
              <div className="pt-4 border-t border-brand-border space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-brand-muted">Lighting condition</span>
                  <span className="font-mono font-medium text-brand-text">
                    {telemetry.lightingQuality}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Lower airway occlusion</span>
                  <span className="font-mono font-medium text-brand-text">
                    {Math.round(telemetry.maskOcclusionScore * 100)}%
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-brand-muted shrink-0">Observation</span>
                  <span className="text-right text-brand-text font-medium">
                    {telemetry.decisionReason}
                  </span>
                </div>
              </div>
            )}

            {/* Honest Prototype Note */}
            <p className="text-[11px] text-brand-muted pt-3 border-t border-brand-border leading-relaxed">
              Educational prototype. Results depend on lighting, face angle, and framing — not a certified medical device.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
};
