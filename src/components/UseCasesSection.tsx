import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, HeartPulse, Building2, ShoppingBag, Train, Globe2 } from 'lucide-react';
import { LiquidCard } from './LiquidCard';
import { ScrambleText } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const USE_CASES = [
  {
    id: 'schools',
    title: 'Schools & Campuses',
    metric: '450+ Daily Students',
    desc: 'Automated morning gate checkpoints prevent bus-arrival queues and keep classrooms safer without teacher monitoring fatigue.',
    sdg: 'SDG 3 · Target 3.3',
    icon: GraduationCap,
    accent: '#00E5FF',
    span: 'lg:col-span-2',
  },
  {
    id: 'hospitals',
    title: 'Hospitals & Clinics',
    metric: 'Zero-Contact Triage',
    desc: 'Waiting room entry tablets remind visitors to adjust surgical or N95 masks before approaching vulnerable patient wards.',
    sdg: 'SDG 3 · Target 3.d',
    icon: HeartPulse,
    accent: '#00FF9D',
    span: 'lg:col-span-2',
  },
  {
    id: 'offices',
    title: 'Offices & Coworking',
    metric: 'Existing Webcams',
    desc: 'Deploys on ordinary reception webcams with zero cloud video retention, ensuring strict workplace data privacy.',
    sdg: 'SDG 11 · Target 11.7',
    icon: Building2,
    accent: '#2979FF',
    span: 'lg:col-span-2',
  },
  {
    id: 'malls',
    title: 'Malls & Public Venues',
    metric: '< 80ms Advisory',
    desc: 'High-throughput entrance screens nudge visitors instantaneously with non-intrusive visual and harmonic audio prompts.',
    sdg: 'SDG 11 · Safe Public Spaces',
    icon: ShoppingBag,
    accent: '#7C4DFF',
    span: 'lg:col-span-3',
  },
  {
    id: 'transport',
    title: 'Transit Terminals',
    metric: 'Browser Kiosk Mode',
    desc: 'Works offline-capable inside bus stations and metro kiosks without installing expensive proprietary hardware appliances.',
    sdg: 'SDG 11 · Resilient Transit',
    icon: Train,
    accent: '#FFC145',
    span: 'lg:col-span-3',
  },
];

export const UseCasesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.impact-card', {
        y: 28,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="py-12 md:py-16 relative border-t border-white/[0.08]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan mb-2.5">
              <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
              <ScrambleText text="06 · REAL-WORLD USE CASES & UN SDGs" />
            </div>
            <h2 className="text-fluid-h2 text-brand-text">
              Designed for campus gates, <span className="gradient-text">built for every public space.</span>
            </h2>
          </div>
          <span className="text-xs font-mono text-brand-muted shrink-0">
            Aligned with UN SDG 3 (Health) &amp; SDG 11 (Communities)
          </span>
        </div>

        {/* Full-Width 6-Column Symmetrical Bento Grid (3 cards row 1, 2 wide cards row 2 = ZERO dead gaps) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {USE_CASES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <LiquidCard
                key={item.id}
                tilt
                className={`impact-card ${item.span} p-5 sm:p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center border bg-white/[0.04]"
                      style={{ borderColor: `${item.accent}45` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: item.accent }} aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-brand-muted">
                      0{idx + 1} · {item.sdg}
                    </span>
                  </div>

                  <span className="text-xs font-mono font-semibold block mb-1" style={{ color: item.accent }}>
                    {item.metric}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-brand-text mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 text-[11px] font-mono text-brand-muted flex items-center justify-between">
                  <span>100% Client-Side</span>
                  <span style={{ color: item.accent }}>Zero Footage Saved</span>
                </div>
              </LiquidCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
