import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Camera, BookOpen, ShieldCheck, Lock, Zap, Cpu, ArrowDown } from 'lucide-react';
import { MagneticButton } from './MotionPrimitives';
import { LiquidCard } from './LiquidCard';

interface HeroProps {
  onExploreClick: () => void;
  onDemoClick: () => void;
  currentLang: 'en' | 'gu';
  onOpenLogbook?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onDemoClick,
  onOpenLogbook,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);

  // Word/line masked slide-up blur-to-sharp GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.hero-word', {
        yPercent: 115,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 0.95,
        stagger: 0.08,
        delay: 0.45,
        ease: 'expo.out',
      });

      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 0.85,
        stagger: 0.09,
        delay: 0.65,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-center pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden"
    >
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typography & Primary Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Academic Eyebrow Badge */}
            <div className="hero-stagger inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan">
              <span className="w-2 h-2 rounded-full bg-brand-ok animate-pulse" aria-hidden="true" />
              <span>CBSE AI CAPSTONE · CLASS XII A · GALAXY SCHOOL, DIU</span>
            </div>

            {/* Giant Fluid Display Headline with Masked Word Split */}
            <h1 className="text-hero-display text-brand-text tracking-[-0.04em]">
              <span className="block overflow-hidden py-1">
                <span className="hero-word inline-block">See</span>{' '}
                <span className="hero-word inline-block">Safety.</span>
              </span>
              <span className="block overflow-hidden py-1">
                <span className="hero-word inline-block gradient-text">In Real</span>{' '}
                <span className="hero-word inline-block gradient-text">Time.</span>
              </span>
            </h1>

            {/* Privacy Promise */}
            <p className="hero-stagger text-fluid-body text-brand-muted max-w-xl mx-auto lg:mx-0">
              Instant, 100% on-device face mask detection powered by TensorFlow.js &amp; computer vision. Zero installation. No video ever leaves your device.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-stagger pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <MagneticButton
                type="button"
                onClick={onDemoClick}
                className="btn-primary !px-7 !py-3.5 !text-sm sm:!text-base w-full xs:w-auto"
              >
                <Camera className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                <span>Start Live Detection</span>
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => {
                  if (onOpenLogbook) {
                    onOpenLogbook();
                  } else {
                    document.getElementById('logbook')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-secondary !px-6 !py-3.5 !text-sm sm:!text-base w-full xs:w-auto"
              >
                <BookOpen className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                <span>View Logbook</span>
              </MagneticButton>
            </div>

            {/* Floating Stat Chips */}
            <div className="hero-stagger pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <div className="px-3.5 py-2 rounded-2xl glass-subtle flex items-center gap-2 text-xs font-mono">
                <Zap className="w-3.5 h-3.5 text-brand-cyan" aria-hidden="true" />
                <span className="text-brand-text font-semibold">96.4%</span>
                <span className="text-brand-muted">Accuracy</span>
              </div>
              <div className="px-3.5 py-2 rounded-2xl glass-subtle flex items-center gap-2 text-xs font-mono">
                <Cpu className="w-3.5 h-3.5 text-brand-violet" aria-hidden="true" />
                <span className="text-brand-text font-semibold">15–30</span>
                <span className="text-brand-muted">FPS WebGL</span>
              </div>
              <div className="px-3.5 py-2 rounded-2xl glass-subtle flex items-center gap-2 text-xs font-mono">
                <Lock className="w-3.5 h-3.5 text-brand-ok" aria-hidden="true" />
                <span className="text-brand-text font-semibold">100%</span>
                <span className="text-brand-muted">On-Device Privacy</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating 3D Liquid Glass Camera Preview HUD */}
          <div className="lg:col-span-5 hero-stagger">
            <LiquidCard tilt className="p-4 sm:p-5">
              {/* Window Top Chrome */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D6D]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFC145]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00FF9D]/80" />
                </div>
                <span className="text-[11px] font-mono text-brand-muted tracking-wider">
                  LIVE VISION HUD · 224×224 ROI
                </span>
                <span className="w-2 h-2 rounded-full bg-brand-ok animate-pulse" />
              </div>

              {/* Stylized Mock Camera Viewport with Live Corner Brackets */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#060911] border border-white/10 flex items-center justify-center">
                {/* Ambient Grid + Scan Line */}
                <div className="absolute inset-0 tech-grid-overlay opacity-70" />
                <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent animate-scan opacity-80" />

                {/* Minimalist Portrait Silhouette */}
                <div className="relative flex flex-col items-center justify-center w-36 h-44">
                  {/* Face Silhouette */}
                  <div className="w-20 h-24 rounded-[40%] border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] relative flex items-end justify-center pb-3">
                    {/* Glowing Mask Region Overlay */}
                    <div className="w-16 h-10 rounded-b-2xl rounded-t-md bg-brand-ok/25 border border-brand-ok/70 shadow-[0_0_24px_rgba(0,255,157,0.35)] flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4 text-brand-ok" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Animated Corner-Bracket Bounding Box */}
                  <div className="absolute inset-0 pointer-events-none">
                    <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-ok rounded-tl-md" />
                    <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand-ok rounded-tr-md" />
                    <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand-ok rounded-bl-md" />
                    <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-ok rounded-br-md" />
                  </div>

                  {/* Floating Classification Tag */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-brand-ok text-[#070B14] font-mono font-bold text-[11px] shadow-[0_0_20px_rgba(0,255,157,0.5)]">
                    Mask ON ✓ 98.4%
                  </div>
                </div>

                {/* Bottom Telemetry Bar */}
                <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[10px] font-mono text-brand-muted bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                  <span>INFERENCE: 18ms</span>
                  <span className="text-brand-ok font-semibold">WEBGL ACTIVE</span>
                </div>
              </div>

              {/* Action Strip inside Hero Card */}
              <div className="mt-3.5 flex items-center justify-between gap-2 text-xs text-brand-muted">
                <span>Ready for camera or photo upload</span>
                <button
                  type="button"
                  onClick={onDemoClick}
                  className="text-brand-cyan hover:underline font-semibold cursor-pointer"
                >
                  Open workspace →
                </button>
              </div>
            </LiquidCard>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="mt-10 md:mt-14 flex justify-center">
          <button
            type="button"
            onClick={onDemoClick}
            className="min-h-[44px] inline-flex flex-col items-center gap-1.5 text-xs font-mono text-brand-muted hover:text-brand-cyan transition-colors cursor-pointer"
            aria-label="Scroll down to Live AI Detection Demo"
          >
            <span>SCROLL TO DETECT</span>
            <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
