import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera, ScanFace, BrainCircuit, ShieldCheck } from 'lucide-react';
import { ScrambleText } from './MotionPrimitives';
import { LiquidCard } from './LiquidCard';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Capture',
    subtitle: 'WebRTC Frame Stream',
    desc: 'Your browser reads 640×480 video frames directly from the webcam or uploaded image in ephemeral client RAM.',
    icon: Camera,
    accent: '#00E5FF',
  },
  {
    num: '02',
    title: 'Detect Face',
    subtitle: 'Spatial ROI Localization',
    desc: 'Biometric Haar & landmark anchors isolate facial proportions and crop a normalized 224×224 region of interest.',
    icon: ScanFace,
    accent: '#2979FF',
  },
  {
    num: '03',
    title: 'Classify Mask',
    subtitle: 'MobileNet v2 + Occlusion',
    desc: 'Dual-stream convolution and cheek-to-airway disparity evaluate respiratory protection across lighting conditions.',
    icon: BrainCircuit,
    accent: '#7C4DFF',
  },
  {
    num: '04',
    title: 'Result',
    subtitle: 'Instant On-Device Advisory',
    desc: 'Draws smooth corner-bracket HUD overlays with confidence percentage, sound chime, and zero cloud transmission.',
    icon: ShieldCheck,
    accent: '#00FF9D',
  },
];

export const HowItWorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Scrub glowing horizontal connector line on desktop
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 55%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.hiw-card', {
        y: 36,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-12 md:py-16 relative border-t border-white/[0.08]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan mb-3">
            <ScrambleText text="02 · PIPELINE WALKTHROUGH" />
          </div>
          <h2 className="text-fluid-h2 text-brand-text">
            Four milliseconds stages from <span className="gradient-text">lens to verdict.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted">
            Every stage executes inside a sandboxed WebGL &amp; canvas loop with automatic tensor disposal.
          </p>
        </div>

        {/* Steps Grid + Glowing Scroll-Drawn Connector Line */}
        <div className="relative">
          {/* Desktop Connector Line */}
          <div className="hidden lg:block absolute top-14 left-[10%] right-[10%] h-[2px] bg-white/10 pointer-events-none">
            <div
              ref={lineRef}
              className="h-full origin-left rounded-full"
              style={{
                background: 'var(--grad)',
                boxShadow: '0 0 18px rgba(0, 229, 255, 0.65)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <LiquidCard key={step.num} tilt className="hiw-card p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center border bg-[#070B14]/80"
                        style={{
                          borderColor: `${step.accent}55`,
                          boxShadow: `0 0 24px ${step.accent}25`,
                        }}
                      >
                        <Icon className="w-6 h-6" style={{ color: step.accent }} aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-brand-muted">
                        STEP {step.num}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono uppercase tracking-wider text-brand-cyan block mb-1">
                      {step.subtitle}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-brand-text mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-brand-muted">
                    <span>In-Browser Runtime</span>
                    <span style={{ color: step.accent }}>WebGL Ready</span>
                  </div>
                </LiquidCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
