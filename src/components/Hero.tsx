import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, ArrowRight, Camera, Sparkles, FileText, Zap, CheckCircle2, AlertTriangle, Cpu, HeartHandshake } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroProps {
  onExploreClick: () => void;
  onDemoClick: () => void;
  currentLang: 'en' | 'gu';
  onOpenLogbook?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onDemoClick, currentLang, onOpenLogbook }) => {
  const prefersReducedMotion = useReducedMotion();
  const heroSceneRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);

  // Animated scene states: 0 = face appears, 1 = scan sweeps, 2 = red NO MASK, 3 = mask slides on + green MASK ON
  const [sceneStep, setSceneStep] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (heroSceneRef.current) {
      observer.observe(heroSceneRef.current);
    }

    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    // Apple fluid choreography loop
    const sequence = [
      setTimeout(() => setSceneStep(1), 900),
      setTimeout(() => setSceneStep(2), 2100),
      setTimeout(() => setSceneStep(3), 3600),
    ];

    const loopInterval = setInterval(() => {
      setSceneStep(0);
      setTimeout(() => setSceneStep(1), 900);
      setTimeout(() => setSceneStep(2), 2100);
      setTimeout(() => setSceneStep(3), 3600);
    }, 6600);

    return () => {
      sequence.forEach(clearTimeout);
      clearInterval(loopInterval);
    };
  }, [isInView, prefersReducedMotion]);

  const hasMask = prefersReducedMotion || sceneStep === 3;
  const isScanning = !prefersReducedMotion && (sceneStep === 1 || sceneStep === 2);
  const isNoMask = !prefersReducedMotion && sceneStep === 2;

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-mesh">
      {/* Ambient background glow accents inspired by Apple Keynote */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-apple-blue/12 via-apple-indigo/8 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1, delayChildren: 0.05 },
              },
            }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Apple Frosted Announcement Pill & Metadata Badges */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="flex flex-wrap items-center gap-2"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-black/40 dark:bg-white/[0.06] border border-white/10 text-apple-blue shadow-apple-sm backdrop-blur-xl">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-apple-blue opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-apple-blue"></span>
                </span>
                <Sparkles className="w-3.5 h-3.5 text-apple-blue shrink-0" />
                <span className="font-semibold tracking-wide">
                  CBSE AI CAPSTONE 2026–27 · GEMS DIU
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-white/[0.04] border border-white/10 text-neutral-300 backdrop-blur-xl">
                <Cpu className="w-3.5 h-3.5 text-apple-teal" />
                <span>Domain: Computer Vision</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-apple-green/10 border border-apple-green/30 text-apple-green backdrop-blur-xl">
                <HeartHandshake className="w-3.5 h-3.5 text-apple-green" />
                <span>UN SDG 3 & SDG 11</span>
              </div>
            </motion.div>

            {/* Apple Typography H1 Headline */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="text-fluid-h1 font-heading font-extrabold text-brand-text tracking-tight leading-[1.03]"
            >
              {currentLang === 'gu' ? (
                <>
                  જુઓ કોણ સુરક્ષિત છે. <br />
                  <span className="gradient-text">
                    ત્વરિત રીતે.
                  </span>
                </>
              ) : (
                <>
                  See who&apos;s protected. <br />
                  <span className="gradient-text">
                    Instantly.
                  </span>
                </>
              )}
            </motion.h1>

            {/* Subtitle with Apple Editorial Weight */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="text-base sm:text-lg text-brand-muted max-w-xl text-fluid-body leading-relaxed font-sans"
            >
              {currentLang === 'gu'
                ? 'એક અદ્યતન એઆઈ મોડેલ જે કોઈ વ્યક્તિએ માસ્ક પહેર્યો છે કે નહીં તે સીધા તમારા બ્રાઉઝરમાં રિયલ-ટાઇમમાં ચકાસે છે.'
                : 'An autonomous computer vision system engineered for campus health checkpoints. Detects face mask compliance in real time, right in your browser with zero video recording.'}
            </motion.p>

            {/* Action Buttons Group with Apple Tactile Feedback */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onDemoClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full btn-primary text-sm font-semibold flex items-center justify-center gap-2.5 cursor-pointer shadow-apple-md"
              >
                <Camera className="w-4 h-4" />
                <span>{currentLang === 'gu' ? 'લાઈવ ડેમો અજમાવો' : 'Try Live Demo'}</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onExploreClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full btn-secondary text-sm font-medium flex items-center justify-center gap-2 cursor-pointer shadow-apple-sm"
              >
                <span>{currentLang === 'gu' ? 'પ્રોજેક્ટ સ્ટોરી વાંચો' : 'Read the Story'}</span>
              </motion.button>

              {onOpenLogbook && (
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={onOpenLogbook}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-full border border-apple-blue/35 bg-apple-blue/10 hover:bg-apple-blue/20 text-apple-blue text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm backdrop-blur-md"
                  title="View and print official CBSE Project Logbook with certificates"
                >
                  <FileText className="w-4 h-4" />
                  <span>{currentLang === 'gu' ? 'સત્તાવાર લોગબુક PDF' : 'Official Logbook PDF'}</span>
                </motion.button>
              )}
            </motion.div>

            {/* Trust Badges - Apple Glass Pills */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full border-t border-brand-border/60"
            >
              <motion.div whileHover={{ y: -2 }} className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-brand-surface/70 border border-brand-border text-xs font-mono font-medium text-brand-text shadow-apple-sm backdrop-blur-md">
                <ShieldCheck className="w-4 h-4 text-apple-blue shrink-0" />
                <span>100% On-Device AI</span>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-brand-surface/70 border border-brand-border text-xs font-mono font-medium text-brand-text shadow-apple-sm backdrop-blur-md">
                <Lock className="w-4 h-4 text-apple-blue shrink-0" />
                <span>0ms Server Lag</span>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-brand-surface/70 border border-brand-border text-xs font-mono font-medium text-brand-text shadow-apple-sm backdrop-blur-md">
                <Zap className="w-4 h-4 text-apple-blue shrink-0" />
                <span>Zero Cloud Storage</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Motion Scanner Showcase (Apple Vision Device Styling) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            ref={heroSceneRef} 
            className="lg:col-span-5 flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="relative w-full max-w-md aspect-square rounded-3xl bento-card p-6 flex flex-col items-center justify-between shadow-apple-lg overflow-hidden bg-brand-surface border border-white/10"
            >
              
              {/* Subtle Ambient Radial Scanner Ring */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className="w-72 h-72 rounded-full border border-apple-blue/40 animate-pulse" />
                <div className="absolute w-52 h-52 rounded-full border border-apple-blue/30" />
                <div className="absolute w-32 h-32 rounded-full border border-apple-blue/20" />
              </div>

              {/* Top HUD Telemetry Header */}
              <div className="w-full flex items-center justify-between z-10 font-mono text-[11px] text-brand-muted pb-2 border-b border-brand-border/60">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-apple-green animate-ping" />
                  <span className="font-semibold text-brand-text tracking-wide">LIVE SURVEILLANCE HUD</span>
                </div>
                <span className="text-apple-blue font-bold px-2 py-0.5 rounded bg-apple-blue/10 border border-apple-blue/20">v2.4 LOCAL</span>
              </div>

              {/* Bounding Box Frame */}
              <div
                className={`relative w-64 h-64 rounded-2xl border-2 transition-all duration-500 flex flex-col items-center justify-center p-4 my-auto z-10 ${
                  hasMask
                    ? 'border-apple-green shadow-apple-glow-green bg-apple-green/5'
                    : isNoMask
                    ? 'border-apple-red shadow-[0_0_35px_rgba(255,69,58,0.35)] bg-apple-red/5'
                    : 'border-brand-border bg-brand-surface-2/40'
                }`}
              >
                {/* Tech Corner Brackets */}
                <div
                  className={`absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 transition-colors ${
                    hasMask ? 'border-apple-green' : isNoMask ? 'border-apple-red' : 'border-apple-blue'
                  }`}
                />
                <div
                  className={`absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 transition-colors ${
                    hasMask ? 'border-apple-green' : isNoMask ? 'border-apple-red' : 'border-apple-blue'
                  }`}
                />
                <div
                  className={`absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 transition-colors ${
                    hasMask ? 'border-apple-green' : isNoMask ? 'border-apple-red' : 'border-apple-blue'
                  }`}
                />
                <div
                  className={`absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 transition-colors ${
                    hasMask ? 'border-apple-green' : isNoMask ? 'border-apple-red' : 'border-apple-blue'
                  }`}
                />

                {/* Sweeping Laser Scan Line */}
                {isScanning && (
                  <div className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-apple-blue to-transparent animate-scan shadow-apple-glow-blue" />
                )}

                {/* Animated Face Silhouette */}
                <svg viewBox="0 0 120 120" className="w-36 h-36" fill="none">
                  {/* Head outline */}
                  <ellipse cx="60" cy="56" rx="38" ry="46" fill="#141F36" stroke="#334155" strokeWidth="2" />
                  {/* Eyes */}
                  <circle cx="46" cy="48" r="3.5" fill="#E8EEF8" />
                  <circle cx="74" cy="48" r="3.5" fill="#E8EEF8" />
                  {/* Eyebrows */}
                  <path d="M40 42C43 40 48 40 52 42" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                  <path d="M68 42C72 40 77 40 80 42" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
                  {/* Nose */}
                  <path d="M60 50V62L56 64" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
                  {/* Mouth (when no mask) */}
                  <path
                    d="M48 76C54 81 66 81 72 76"
                    stroke="#FF453A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className={`transition-opacity duration-300 ${hasMask ? 'opacity-0' : 'opacity-100'}`}
                  />
                  {/* Mask (slides down into place) */}
                  <g
                    className={`transition-all duration-700 ${
                      hasMask
                        ? 'opacity-100 translate-y-0 scale-100'
                        : 'opacity-0 -translate-y-8 scale-90'
                    }`}
                  >
                    <path
                      d="M30 60C30 57 32 55 35 55L60 58L85 55C88 55 90 57 90 60V68C90 78 80 86 60 86C40 86 30 78 30 68V60Z"
                      fill="url(#heroMaskGradient)"
                    />
                    <path d="M30 60C25 62 22 66 22 70C22 74 25 78 30 76" stroke="#2997FF" strokeWidth="1.5" />
                    <path d="M90 60C95 62 98 66 98 70C98 74 95 78 90 76" stroke="#2997FF" strokeWidth="1.5" />
                    <path d="M36 67H84M38 74H82" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
                  </g>
                  <defs>
                    <linearGradient id="heroMaskGradient" x1="30" y1="55" x2="90" y2="86" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#2997FF" />
                      <stop offset="1" stopColor="#0071E3" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Floating State Badge with Icon */}
                <div
                  className={`mt-4 px-4 py-1.5 rounded-full font-mono text-xs font-bold flex items-center gap-1.5 transition-all duration-300 shadow-sm ${
                    hasMask
                      ? 'bg-apple-green text-black shadow-apple-glow-green font-semibold'
                      : isNoMask
                      ? 'bg-apple-red text-white shadow-[0_0_20px_rgba(255,69,58,0.5)]'
                      : 'bg-brand-surface-2 text-brand-muted border border-brand-border'
                  }`}
                >
                  {hasMask ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>MASK ON 98%</span>
                    </>
                  ) : isNoMask ? (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>NO MASK 94%</span>
                    </>
                  ) : (
                    <>
                      <span className="w-2 h-2 rounded-full bg-apple-blue animate-ping" />
                      <span>ANALYSING AIRWAY...</span>
                    </>
                  )}
                </div>
              </div>

              {/* Bottom Interactive Simulation Legend */}
              <div className="w-full pt-2 border-t border-brand-border/60 flex items-center justify-between text-[11px] font-mono text-brand-muted z-10">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-apple-blue" />
                  NEURAL INFERENCE
                </span>
                <span className="text-apple-blue font-semibold">
                  STATUS: {hasMask ? 'VERIFIED (SAFE)' : isNoMask ? 'FLAGGED (ALERT)' : 'MONITORING'}
                </span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
