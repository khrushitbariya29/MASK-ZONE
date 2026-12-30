import React from 'react';
import { Zap, Lock, Globe, Smartphone, Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { LiquidCard } from './LiquidCard';
import { ScrambleText } from './MotionPrimitives';

const BENTO_FEATURES = [
  {
    id: 'realtime',
    title: 'Real-Time Detection',
    tag: '< 80ms LATENCY',
    desc: 'Runs at 15–30 FPS directly on WebGL hardware acceleration with temporal smoothing to prevent frame flicker.',
    icon: Zap,
    span: 'md:col-span-2',
    accent: '#00E5FF',
  },
  {
    id: 'private',
    title: '100% Private',
    tag: 'ZERO SERVER UPLOADS',
    desc: 'Every pixel stays inside ephemeral device RAM. No telemetry, cookies, or facial templates ever leave your browser.',
    icon: Lock,
    span: 'md:col-span-1',
    accent: '#00FF9D',
  },
  {
    id: 'noinstall',
    title: 'No Install Required',
    tag: 'INSTANT WEB APP',
    desc: 'Launch directly in Chrome, Safari, or Edge without downloading heavy desktop runtimes or native SDKs.',
    icon: Globe,
    span: 'md:col-span-1',
    accent: '#2979FF',
  },
  {
    id: 'mobile',
    title: 'Mobile Ready',
    tag: 'RESPONSIVE HUD',
    desc: 'Front/back camera switching, mirror toggle, and thumb-friendly 44px controls crafted cleanly for phones and tablets.',
    icon: Smartphone,
    span: 'md:col-span-2',
    accent: '#7C4DFF',
  },
  {
    id: 'lightweight',
    title: 'Lightweight Model',
    tag: 'EDGE OPTIMIZED',
    desc: 'Depthwise-separable MobileNet architecture paired with chromatic airway heuristics keeps CPU/battery impact minimal.',
    icon: Cpu,
    span: 'md:col-span-1',
    accent: '#FFC145',
  },
  {
    id: 'education',
    title: 'Open for Education',
    tag: 'CBSE CODE 843',
    desc: 'Full transparent documentation, empathy research, dataset breakdown, and interactive confusion matrix for student evaluators.',
    icon: GraduationCap,
    span: 'md:col-span-2',
    accent: '#00E5FF',
  },
];

export const FeaturesBentoSection: React.FC = () => {
  return (
    <section id="features" className="py-12 md:py-16 relative border-t border-white/[0.08]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan mb-3">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <ScrambleText text="05 · CAPABILITIES BENTO GRID" />
          </div>
          <h2 className="text-fluid-h2 text-brand-text">
            Engineered for speed, <span className="gradient-text">built for ethics.</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-brand-muted">
            Hover across cards to explore our cursor-reactive specular glass architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BENTO_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <LiquidCard key={feat.id} tilt className={`${feat.span} p-5 sm:p-6 flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border bg-white/[0.04]"
                      style={{ borderColor: `${feat.accent}45` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: feat.accent }} aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-brand-muted">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-brand-text mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </LiquidCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
