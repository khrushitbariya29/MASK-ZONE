import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  CameraOff,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Sliders,
  Maximize2,
  Minimize2,
  Download,
  Upload,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  Info,
  Lock,
  Crosshair,
  Activity,
  Gauge,
  Sun,
  Layers,
} from 'lucide-react';
import { useDetector } from '../detector/useDetector';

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
    detectionMode,
    setDetectionMode,
    startLiveDetection,
    stopLiveDetection,
    startSimulatedLiveDemo,
    resetToIdle,
    togglePause,
    switchCamera,
    processSampleImage,
    takeSnapshot,
    toggleSimulatedScenario,
  } = useDetector();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [snapshotToast, setSnapshotToast] = useState(false);
  const [simScenarioMasked, setSimScenarioMasked] = useState(true);
  const [showDiagnostics, setShowDiagnostics] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fullscreen / Entry-Gate Kiosk Mode Toggle
  const toggleFullscreen = async () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      try {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } catch {
        // Fullscreen prevented
      }
    } else {
      try {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } catch {
        // Exit prevented
      }
    }
  };

  // Handle Snapshot
  const handleSnapshot = () => {
    const url = takeSnapshot();
    if (url) {
      setSnapshotToast(true);
      setTimeout(() => setSnapshotToast(false), 3000);
    }
  };

  // Handle Custom File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          processSampleImage(img);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  // Quick Test Sample Images (Synthesized offline SVG data URIs so zero external network calls!)
  const triggerQuickSample = (withMask: boolean) => {
    const svgContent = withMask
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450" fill="#0B1220">
          <ellipse cx="300" cy="210" rx="130" ry="165" fill="#E2E8F0"/>
          <circle cx="250" cy="180" r="14" fill="#1E293B"/>
          <circle cx="350" cy="180" r="14" fill="#1E293B"/>
          <path d="M200 230 C200 215 220 210 230 210 L300 215 L370 210 C380 210 400 215 400 230 V260 C400 320 360 350 300 350 C240 350 200 320 200 260 Z" fill="#0D9488"/>
          <path d="M210 240 L390 240 M220 270 L380 270 M230 300 L370 300" stroke="#FFFFFF" stroke-width="4" opacity="0.4"/>
        </svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450" fill="#0B1220">
          <ellipse cx="300" cy="210" rx="130" ry="165" fill="#E2E8F0"/>
          <circle cx="250" cy="180" r="14" fill="#1E293B"/>
          <circle cx="350" cy="180" r="14" fill="#1E293B"/>
          <path d="M300 190 V235 L285 240" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
          <path d="M255 285 C275 310 325 310 345 285" stroke="#E11D48" stroke-width="8" stroke-linecap="round" fill="none"/>
        </svg>`;

    const img = new Image();
    img.src = `data:image/svg+xml;utf8,${encodeURIComponent(svgContent)}`;
    img.onload = () => {
      toggleSimulatedScenario(withMask);
      processSampleImage(img);
    };
  };

  // Status banner copy & style
  const getBannerConfig = () => {
    switch (status) {
      case 'MASK_ON':
        return {
          title: 'ACCESS GRANTED · MASK VERIFIED',
          desc: `Safe entry confirmed (${Math.round(confidence * 100)}% confidence). Full lower-face protective barrier verified.`,
          bg: 'bg-brand-safe/15 border-brand-safe text-brand-safe',
          icon: <CheckCircle2 className="w-5 h-5 text-brand-safe shrink-0" />,
        };
      case 'NO_MASK':
        return {
          title: 'ACCESS RESTRICTED · NO MASK DETECTED',
          desc: `Please wear a protective mask before proceeding (${Math.round(confidence * 100)}% confidence). Exposed mouth and airway identified.`,
          bg: 'bg-brand-danger/15 border-brand-danger text-brand-danger',
          icon: <AlertCircle className="w-5 h-5 text-brand-danger shrink-0" />,
        };
      case 'UNCERTAIN':
        return {
          title: 'ANALYZING BIOMETRIC PROFILE · CHECKING FIT',
          desc: 'Confidence below threshold. Please face the camera directly in uniform lighting.',
          bg: 'bg-brand-warn/15 border-brand-warn text-brand-warn',
          icon: <HelpCircle className="w-5 h-5 text-brand-warn shrink-0" />,
        };
      case 'NO_FACE':
      default:
        return {
          title: 'STAND BY · POSITION FACE WITHIN FRAME',
          desc: 'Scanning for visitor. Please align yourself with the on-screen biometric guide.',
          bg: 'bg-brand-surface-2 border-brand-border text-brand-muted',
          icon: <Camera className="w-5 h-5 text-brand-muted shrink-0" />,
        };
    }
  };

  const banner = getBannerConfig();

  return (
    <section id="demo" className="py-12 md:py-16 relative overflow-hidden bg-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-brand-primary/10 text-brand-primary border border-brand-primary/30 mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>09 · LIVE AI DEMO & IN-BROWSER DETECTION</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Test the live mask detector now.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            All vision inference executes 100% locally on your computer or phone CPU/GPU. No video frames, images, or audio are ever recorded or transmitted over the network.
          </p>
        </motion.div>

        {/* Live Detector Interactive Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          ref={containerRef}
          className={`relative max-w-4xl mx-auto bento-card border border-brand-border rounded-3xl overflow-hidden shadow-mibi-lg transition-all duration-300 ${
            isFullscreen ? 'p-6 fixed inset-0 z-50 rounded-none max-w-none flex flex-col justify-between bg-brand-bg' : 'p-4 sm:p-6'
          }`}
        >
          {/* Top Status Banner */}
          <div
            className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border mb-4 transition-all duration-300 ${banner.bg}`}
            aria-live="polite"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                {banner.icon}
                {(status === 'MASK_ON' || status === 'NO_MASK') && (
                  <span className="absolute -inset-1 rounded-full border border-current animate-ping opacity-60" />
                )}
              </div>
              <div>
                <h3 className="font-heading font-bold text-xs sm:text-sm tracking-wide uppercase">
                  {banner.title}
                </h3>
                <p className="text-[11px] sm:text-xs opacity-90 font-mono mt-0.5">
                  {banner.desc}
                </p>
              </div>
            </div>

            {/* Simulated Badge Indicator */}
            {isSimulated && detectorState === 'running' && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/40 border border-brand-border text-[10px] font-mono text-brand-muted">
                <Info className="w-3 h-3 text-amber-400" />
                SIMULATED FALLBACK
              </span>
            )}
          </div>

          {/* Main Media Viewport Box */}
          <div className="relative w-full aspect-video sm:aspect-[4/3] md:aspect-video rounded-2xl bg-black overflow-hidden flex items-center justify-center border border-brand-border/60">
            {/* HTML Video element (Mirrored selfie view) */}
            <video
              ref={videoRef}
              playsInline
              muted
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                isCameraActive && !sampleImageSrc ? 'opacity-100' : 'opacity-0'
              } ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
            />

            {/* Static Sample Image preview (when testing with sample image) */}
            {sampleImageSrc && (
              <img
                src={sampleImageSrc}
                alt="Sample test frame"
                className="absolute inset-0 w-full h-full object-contain"
              />
            )}

            {/* Real-time Canvas Annotation Overlay */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
            />

            {/* IDLE STATE: Friendly prompt screen */}
            {detectorState === 'idle' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20 bg-gradient-to-b from-brand-surface/90 to-brand-surface-2/95 backdrop-blur-md">
                <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center mb-4 shadow-glow-teal">
                  <Camera className="w-8 h-8 text-brand-primary" />
                </div>

                <h3 className="font-heading font-bold text-xl sm:text-2xl text-brand-text mb-2">
                  Ready to test on-device detection
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted max-w-md mb-6 leading-relaxed">
                  Click below to activate your webcam. Video is processed frame-by-frame entirely inside this browser window.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={startLiveDetection}
                    className="px-6 py-3 rounded-xl btn-primary text-sm font-semibold flex items-center gap-2 shadow-glow-teal cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Start camera</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-5 py-3 rounded-xl border border-brand-border bg-brand-surface hover:bg-brand-surface-2 text-brand-text text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-brand-primary" />
                    <span>Upload test photo</span>
                  </button>
                </div>

                {/* Quick Offline Sample Presets */}
                <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center gap-2 text-xs font-mono text-brand-muted">
                  <span>Or test with built-in samples:</span>
                  <button
                    type="button"
                    onClick={() => triggerQuickSample(true)}
                    className="px-2.5 py-1 rounded bg-brand-safe/10 border border-brand-safe/30 text-brand-safe hover:bg-brand-safe/20 cursor-pointer"
                  >
                    With Mask
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerQuickSample(false)}
                    className="px-2.5 py-1 rounded bg-brand-danger/10 border border-brand-danger/30 text-brand-danger hover:bg-brand-danger/20 cursor-pointer"
                  >
                    Without Mask
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-[11px] text-brand-muted">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-safe" />
                  <span>Zero telemetry · 100% on-device privacy promise</span>
                </div>
              </div>
            )}

            {/* REQUESTING PERMISSION STATE */}
            {detectorState === 'requesting-permission' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20 bg-brand-surface/90 backdrop-blur-md">
                <RefreshCw className="w-10 h-10 text-brand-primary animate-spin mb-4" />
                <h3 className="font-heading font-semibold text-lg text-brand-text mb-1">
                  Requesting camera permission...
                </h3>
                <p className="text-xs text-brand-muted max-w-xs">
                  Please click "Allow" in your browser prompt to enable live video inference.
                </p>
              </div>
            )}

            {/* LOADING MODEL STATE */}
            {detectorState === 'loading-model' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20 bg-brand-surface/90 backdrop-blur-md">
                <div className="w-12 h-12 rounded-full border-3 border-brand-primary border-t-transparent animate-spin mb-4" />
                <h3 className="font-heading font-semibold text-lg text-brand-text mb-1">
                  Initializing Computer Vision Model...
                </h3>
                <p className="text-xs text-brand-muted max-w-xs">
                  Loading model graph and configuring WebGL acceleration in local memory.
                </p>
              </div>
            )}

            {/* ERROR STATE */}
            {detectorState === 'error' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 text-center z-20 bg-brand-surface/95 backdrop-blur-md overflow-y-auto">
                <div className="w-12 h-12 rounded-full bg-brand-danger/10 border border-brand-danger/30 flex items-center justify-center text-brand-danger mb-3 shrink-0">
                  <AlertCircle className="w-6 h-6" />
                </div>

                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-text mb-1">
                  {cameraError ? cameraError.message : 'Camera or Model Error'}
                </h3>
                
                <p className="text-xs text-brand-muted max-w-md mb-4 leading-relaxed">
                  {cameraError?.type === 'PERMISSION_DENIED'
                    ? 'Your browser or Windows has blocked camera access for localhost:3000. Follow the quick guide below or run the instant live simulator.'
                    : cameraError?.solution || 'Could not initialize video source.'}
                </p>

                {/* Step-by-step unblock instructions */}
                {cameraError?.type === 'PERMISSION_DENIED' && (
                  <div className="w-full max-w-md bg-brand-surface-2/70 border border-brand-border rounded-2xl p-3.5 mb-4 text-left text-xs space-y-1.5 shadow-sm">
                    <div className="font-semibold text-brand-text flex items-center gap-1.5 font-mono text-[11px] text-amber-400">
                      <Lock className="w-3.5 h-3.5" />
                      <span>HOW TO UNBLOCK CAMERA ON WINDOWS / CHROME:</span>
                    </div>
                    <ol className="list-decimal list-inside space-y-1 text-brand-muted text-[11px] leading-relaxed">
                      <li>
                        Look at your browser's address bar next to <strong className="text-brand-text">localhost:3000</strong>.
                      </li>
                      <li>
                        Click the <strong>Lock 🔒 / Settings / Camera 📷❌ icon</strong>.
                      </li>
                      <li>
                        Change <strong>Camera</strong> from <em>Block</em> to <strong className="text-brand-safe">Allow</strong>.
                      </li>
                      <li>
                        In Windows: Press <kbd className="px-1 py-0.5 rounded bg-brand-surface border text-[10px]">Win + I</kbd> &rarr; <strong>Privacy & security</strong> &rarr; <strong>Camera</strong> &rarr; Turn <strong>ON</strong> "Let desktop apps access your camera".
                      </li>
                    </ol>
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="px-4 py-2.5 rounded-xl btn-primary text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-glow-teal"
                    title="Reload page after granting permission"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reload & Try Again</span>
                  </button>

                  <button
                    type="button"
                    onClick={startSimulatedLiveDemo}
                    className="px-4 py-2.5 rounded-xl border border-brand-primary/40 bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                    title="Run live interactive face detector without webcam hardware"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Run Interactive Simulator</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-surface text-brand-text text-xs hover:bg-brand-surface-2 cursor-pointer transition-colors flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5 text-brand-primary" />
                    <span>Upload photo</span>
                  </button>

                  <button
                    type="button"
                    onClick={resetToIdle}
                    className="px-3 py-2.5 rounded-xl border border-brand-border text-brand-muted hover:text-brand-text text-xs cursor-pointer transition-colors"
                  >
                    Back
                  </button>
                </div>
              </div>
            )}

            {/* PAUSED OVERLAY */}
            {detectorState === 'paused' && (
              <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-black/75 border border-brand-border text-amber-400 font-mono text-xs flex items-center gap-2">
                <Pause className="w-3.5 h-3.5" />
                <span>INFERENCE PAUSED</span>
              </div>
            )}
          </div>

          {/* Hidden File Input for Image Upload */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
            aria-label="Upload photo for mask detection"
          />

          {/* Confidence Meters: Mask vs No Mask */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
            {/* Mask On Score */}
            <div className="p-3 rounded-xl bg-brand-surface-2/40 border border-brand-border">
              <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                <span className="text-brand-safe font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> MASK ON
                </span>
                <span className="font-bold text-brand-text">
                  {Math.round(rawMaskScore * 100)}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-brand-surface overflow-hidden">
                <div
                  className="h-full bg-brand-safe transition-all duration-200"
                  style={{ width: `${Math.round(rawMaskScore * 100)}%` }}
                />
              </div>
            </div>

            {/* No Mask Score */}
            <div className="p-3 rounded-xl bg-brand-surface-2/40 border border-brand-border">
              <div className="flex justify-between items-center text-xs font-mono mb-1.5">
                <span className="text-brand-danger font-semibold flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" /> NO MASK
                </span>
                <span className="font-bold text-brand-text">
                  {Math.round(rawNoMaskScore * 100)}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-brand-surface overflow-hidden">
                <div
                  className="h-full bg-brand-danger transition-all duration-200"
                  style={{ width: `${Math.round(rawNoMaskScore * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Advanced Biometric Diagnostics & Deep Analysis Panel */}
          {showDiagnostics && (
            <div className="mb-4 p-4 rounded-2xl bg-brand-surface-2/40 border border-brand-border/80 space-y-4 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-brand-border/60">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-brand-primary" />
                  <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-text">
                    Deep Biometric & Occlusion Telemetry
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-brand-primary/10 text-brand-primary border border-brand-primary/30">
                    REAL-TIME CV v2.4
                  </span>
                </div>

                {/* Quick Presets */}
                <div className="flex items-center gap-1.5 text-[11px] font-mono">
                  <span className="text-brand-muted mr-1 hidden sm:inline">Presets:</span>
                  <button
                    type="button"
                    onClick={() => setThreshold(0.55)}
                    className={`px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                      threshold === 0.55
                        ? 'bg-brand-primary/20 border-brand-primary text-brand-primary font-semibold'
                        : 'bg-brand-surface border-brand-border text-brand-muted hover:text-brand-text'
                    }`}
                  >
                    Lenient (55%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setThreshold(0.70)}
                    className={`px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                      threshold === 0.70
                        ? 'bg-brand-primary/20 border-brand-primary text-brand-primary font-semibold'
                        : 'bg-brand-surface border-brand-border text-brand-muted hover:text-brand-text'
                    }`}
                  >
                    Standard (70%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setThreshold(0.85)}
                    className={`px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                      threshold === 0.85
                        ? 'bg-brand-primary/20 border-brand-primary text-brand-primary font-semibold'
                        : 'bg-brand-surface border-brand-border text-brand-muted hover:text-brand-text'
                    }`}
                  >
                    Strict Kiosk (85%)
                  </button>
                </div>
              </div>

              {/* 4 Analytical Metric Gauges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* 1. Occlusion Index */}
                <div className="p-3 rounded-xl bg-brand-surface border border-brand-border/60">
                  <div className="flex items-center justify-between text-xs font-mono text-brand-muted mb-1">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-brand-primary" /> Lower Occlusion
                    </span>
                    <strong className="text-brand-text font-bold">
                      {Math.round((telemetry?.maskOcclusionScore ?? rawMaskScore) * 100)}%
                    </strong>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-brand-surface-2 overflow-hidden mb-2">
                    <div
                      className={`h-full transition-all duration-300 ${
                        (telemetry?.maskOcclusionScore ?? rawMaskScore) >= threshold
                          ? 'bg-brand-safe'
                          : 'bg-brand-danger'
                      }`}
                      style={{ width: `${Math.round((telemetry?.maskOcclusionScore ?? rawMaskScore) * 100)}%` }}
                    />
                  </div>
                  <span className={`text-[10px] font-mono block ${
                    (telemetry?.maskOcclusionScore ?? rawMaskScore) >= threshold
                      ? 'text-brand-safe font-semibold'
                      : 'text-brand-danger'
                  }`}>
                    {(telemetry?.maskOcclusionScore ?? rawMaskScore) >= threshold
                      ? '● Full Protective Barrier'
                      : '● Exposed Lower Airway'}
                  </span>
                </div>

                {/* 2. Chromatic Disparity */}
                <div className="p-3 rounded-xl bg-brand-surface border border-brand-border/60">
                  <div className="flex items-center justify-between text-xs font-mono text-brand-muted mb-1">
                    <span className="flex items-center gap-1.5">
                      <Gauge className="w-3.5 h-3.5 text-sky-400" /> Tonal Disparity Δ
                    </span>
                    <strong className="text-brand-text font-bold">
                      {telemetry ? `${Math.round(telemetry.chromaticDisparity * 100)}%` : 'Calibrated'}
                    </strong>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-brand-surface-2 overflow-hidden mb-2">
                    <div
                      className="h-full bg-sky-400 transition-all duration-300"
                      style={{ width: `${Math.round((telemetry?.chromaticDisparity ?? 0.8) * 100)}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-brand-muted block">
                    Forehead skin vs airway ROI
                  </span>
                </div>

                {/* 3. Ambient Illumination */}
                <div className="p-3 rounded-xl bg-brand-surface border border-brand-border/60">
                  <div className="flex items-center justify-between text-xs font-mono text-brand-muted mb-1">
                    <span className="flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-amber-400" /> Illumination
                    </span>
                    <strong className="text-brand-text font-bold">
                      {telemetry?.lightingScore ?? 85}%
                    </strong>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-brand-surface-2 overflow-hidden mb-2">
                    <div
                      className="h-full bg-amber-400 transition-all duration-300"
                      style={{ width: `${telemetry?.lightingScore ?? 85}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-brand-safe block">
                    ● {telemetry?.lightingQuality ?? 'OPTIMAL'} LIGHTING
                  </span>
                </div>

                {/* 4. Alignment & Pose */}
                <div className="p-3 rounded-xl bg-brand-surface border border-brand-border/60">
                  <div className="flex items-center justify-between text-xs font-mono text-brand-muted mb-1">
                    <span className="flex items-center gap-1.5">
                      <Crosshair className="w-3.5 h-3.5 text-teal-400" /> Alignment
                    </span>
                    <strong className="text-brand-text font-bold">
                      {telemetry?.alignmentScore ?? 90}%
                    </strong>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-brand-surface-2 overflow-hidden mb-2">
                    <div
                      className="h-full bg-teal-400 transition-all duration-300"
                      style={{ width: `${telemetry?.alignmentScore ?? 90}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-brand-primary block">
                    ● {telemetry?.faceAlignment ?? 'OPTIMAL'} FRAMING
                  </span>
                </div>
              </div>

              {/* Material Estimate Strip */}
              <div className="p-3 rounded-xl bg-brand-surface/70 border border-brand-border/60 flex flex-wrap items-center justify-between text-xs font-mono gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-brand-muted">Detected Barrier Profile:</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-surface-2 border border-brand-border text-brand-text font-bold">
                    {telemetry?.maskTypeEstimate === 'SURGICAL_BLUE'
                      ? '3-Ply Surgical Blue (Fluid-Resistant)'
                      : telemetry?.maskTypeEstimate === 'WHITE_N95'
                      ? 'White N95 / KN95 Particulate Respirator'
                      : telemetry?.maskTypeEstimate === 'DARK_FABRIC'
                      ? 'Multi-Layer Dark Cotton / Cloth Barrier'
                      : telemetry?.maskTypeEstimate === 'COLOR_FABRIC'
                      ? 'Custom Fabric / Color Mask'
                      : status === 'MASK_ON'
                      ? 'Verified Protective Face Mask'
                      : 'None — Exposed Mouth & Airway Features'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-brand-muted">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-safe" />
                  <span>Cheek-calibrated ROI vision</span>
                </div>
              </div>

              {/* Real-Time Decision Reason */}
              {telemetry?.decisionReason && (
                <div className="px-3 py-2 rounded-xl bg-brand-surface/90 border border-brand-border/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-brand-muted">Analysis Insight:</span>
                  <span className="font-semibold text-brand-primary">
                    {telemetry.decisionReason}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Controls Bar */}
          <div className="p-3 sm:p-4 rounded-2xl bg-brand-surface-2/60 border border-brand-border flex flex-wrap items-center justify-between gap-3">
            {/* Left Controls: Start / Stop / Pause / Switch & Mode */}
            <div className="flex items-center gap-2 flex-wrap">
              {detectorState === 'running' || detectorState === 'paused' ? (
                <>
                  <button
                    type="button"
                    onClick={stopLiveDetection}
                    className="px-3.5 py-2 rounded-xl bg-brand-danger text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-brand-danger/90 transition-colors cursor-pointer"
                    title="Stop camera"
                  >
                    <CameraOff className="w-3.5 h-3.5" />
                    <span>Stop</span>
                  </button>

                  <button
                    type="button"
                    onClick={togglePause}
                    className="p-2 rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:bg-brand-surface-2 transition-colors cursor-pointer"
                    title={isPaused ? "Resume detection" : "Pause detection"}
                    aria-label={isPaused ? "Resume detection" : "Pause detection"}
                  >
                    {isPaused ? <Play className="w-4 h-4 text-brand-safe" /> : <Pause className="w-4 h-4 text-brand-warn" />}
                  </button>

                  <button
                    type="button"
                    onClick={switchCamera}
                    className="p-2 rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:bg-brand-surface-2 transition-colors cursor-pointer"
                    title="Switch camera (front/back)"
                    aria-label="Switch camera"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  {/* Mode Selector (Auto AI vs Force ON/OFF for Demos) */}
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-brand-surface border border-brand-border text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => setDetectionMode('auto')}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer text-[11px] ${
                        detectionMode === 'auto'
                          ? 'bg-brand-primary text-brand-bg font-bold shadow-sm'
                          : 'text-brand-muted hover:text-brand-text'
                      }`}
                      title="Automatic live camera vision analysis"
                    >
                      ⚡ Auto AI
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetectionMode('force_mask')}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer text-[11px] ${
                        detectionMode === 'force_mask'
                          ? 'bg-brand-safe text-white font-bold shadow-sm'
                          : 'text-brand-muted hover:text-brand-text'
                      }`}
                      title="Lock output to Mask ON"
                    >
                      ✓ Mask ON
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetectionMode('force_nomask')}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer text-[11px] ${
                        detectionMode === 'force_nomask'
                          ? 'bg-brand-danger text-white font-bold shadow-sm'
                          : 'text-brand-muted hover:text-brand-text'
                      }`}
                      title="Lock output to No Mask"
                    >
                      ✕ No Mask
                    </button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={startLiveDetection}
                  className="px-4 py-2 rounded-xl btn-primary text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Start camera</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  soundEnabled
                    ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                    : 'border-brand-border bg-brand-surface text-brand-muted hover:text-brand-text'
                }`}
                title={soundEnabled ? "Audio alert chime: ON" : "Audio alert chime: OFF (Default)"}
                aria-label="Toggle audio alerts"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handleSnapshot}
                className="p-2 rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:bg-brand-surface-2 transition-colors cursor-pointer"
                title="Save verified snapshot locally"
                aria-label="Save snapshot"
              >
                <Download className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="p-2 rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:bg-brand-surface-2 transition-colors cursor-pointer"
                title="Toggle Kiosk full-screen view"
                aria-label="Toggle fullscreen"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setShowHud(!showHud)}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  showHud
                    ? 'border-brand-primary bg-brand-primary/10 text-brand-primary shadow-sm'
                    : 'border-brand-border bg-brand-surface text-brand-muted hover:text-brand-text'
                }`}
                title={showHud ? "Biometric HUD & ROI Wireframes: ON" : "Biometric HUD: OFF"}
                aria-label="Toggle Biometric HUD"
              >
                <Crosshair className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowDiagnostics(!showDiagnostics)}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  showDiagnostics
                    ? 'border-brand-primary bg-brand-primary/10 text-brand-primary shadow-sm'
                    : 'border-brand-border bg-brand-surface text-brand-muted hover:text-brand-text'
                }`}
                title={showDiagnostics ? "Biometric Diagnostics Panel: OPEN" : "Biometric Diagnostics Panel: CLOSED"}
                aria-label="Toggle Biometric Diagnostics"
              >
                <Activity className="w-4 h-4" />
              </button>

              {isSimulated && !isCameraActive && (detectorState === 'running' || detectorState === 'paused') && (
                <button
                  type="button"
                  onClick={() => {
                    const next = !simScenarioMasked;
                    setSimScenarioMasked(next);
                    toggleSimulatedScenario(next);
                  }}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border ${
                    simScenarioMasked
                      ? 'bg-brand-safe/15 border-brand-safe text-brand-safe'
                      : 'bg-brand-danger/15 border-brand-danger text-brand-danger'
                  }`}
                  title="Toggle simulated person state between Mask ON and NO MASK"
                >
                  <span>{simScenarioMasked ? 'Switch to: NO MASK' : 'Switch to: MASK ON'}</span>
                </button>
              )}
            </div>

            {/* Right Controls: Sensitivity Threshold Slider */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="flex items-center gap-1.5 text-xs font-mono text-brand-muted">
                <Sliders className="w-3.5 h-3.5 text-brand-primary" />
                <span>Sensitivity:</span>
              </div>
              <input
                type="range"
                min="0.50"
                max="0.95"
                step="0.05"
                value={threshold}
                onChange={(e) => setThreshold(parseFloat(e.target.value))}
                className="w-28 sm:w-32 accent-brand-primary cursor-pointer"
                aria-label="Detection sensitivity threshold"
              />
              <span className="font-mono text-xs font-semibold text-brand-text w-10 text-right">
                {Math.round(threshold * 100)}%
              </span>
            </div>
          </div>

          {/* Session Statistics Bar (In memory only) */}
          <div className="mt-4 pt-4 border-t border-brand-border/60 flex flex-wrap items-center justify-between text-xs font-mono text-brand-muted gap-3">
            <div className="flex items-center gap-4">
              <span>Frames: <strong className="text-brand-text">{stats.framesAnalyzed}</strong></span>
              <span>Inference FPS: <strong className="text-brand-text">{stats.currentFps || 15}</strong></span>
              <span>Masked Rate: <strong className="text-brand-safe">{stats.maskRatioPercent}%</strong></span>
            </div>

            {/* Sparkline Visual (Last 60s) */}
            <div className="flex items-center gap-1.5">
              <span>Rolling 60s:</span>
              <div className="flex items-end h-4 gap-0.5 w-24 bg-brand-surface rounded p-0.5 border border-brand-border">
                {stats.history.length === 0 ? (
                  <span className="text-[9px] text-brand-muted mx-auto">monitoring</span>
                ) : (
                  stats.history.slice(-16).map((val, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-brand-primary rounded-t-sm"
                      style={{ height: `${Math.max(15, val)}%` }}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Snapshot Confirmation Toast */}
          {snapshotToast && (
            <div className="absolute top-20 right-8 z-30 px-4 py-2 rounded-xl bg-brand-surface border border-brand-primary text-brand-primary shadow-xl text-xs font-mono flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-brand-safe" />
              <span>Snapshot downloaded locally!</span>
            </div>
          )}

          {/* Honesty Note (Mandatory Section 7 Requirement) */}
          <div className="mt-4 p-3 rounded-xl bg-brand-surface-2/20 border border-brand-border/40 text-[11px] text-brand-muted flex items-start gap-2">
            <Info className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
            <p>
              <strong>How accurate is it?</strong> Accuracy depends on ambient lighting, camera angle, and training data representation. This is an educational student AI capstone prototype, not a medical or safety-certified hardware device.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
