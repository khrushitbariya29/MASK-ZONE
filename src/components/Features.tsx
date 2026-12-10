import React from 'react';
import { Lock, Camera, Sliders, Volume2, Download, Cpu } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const FEATURES = [
  {
    icon: Lock,
    title: 'Zero cloud uploads',
    desc: 'All image and video frames stay in local browser memory and are discarded immediately after inspection.',
  },
  {
    icon: Camera,
    title: 'Photo upload & live camera',
    desc: 'Test static PNG/JPG/WebP photos via drag-and-drop or switch to your front or back camera in real time.',
  },
  {
    icon: Sliders,
    title: 'Adjustable threshold',
    desc: 'Tune confidence sensitivity between 50% and 95% to flag uncertain lighting or partial coverage.',
  },
  {
    icon: Volume2,
    title: 'Optional audio alerts',
    desc: 'Toggle synthesized Web Audio tones for hands-free compliance cues without autoplaying sound.',
  },
  {
    icon: Download,
    title: 'Local snapshot export',
    desc: 'Download an annotated PNG frame with bounding box and timestamp directly on your device.',
  },
  {
    icon: Cpu,
    title: 'Runs on standard hardware',
    desc: 'Requires only a modern browser — no custom entrance hardware, cloud accounts, or software installs.',
  },
];

export const Features: React.FC = () => {
  const { ref, isVisible } = useReveal(0.1);

  return (
    <section
      id="features"
      className="py-12 sm:py-16 border-t border-brand-border/70 bg-brand-surface/30"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-primary">
            Core Capabilities
          </p>
          <h2 className="text-fluid-h2 text-brand-text mt-1">
            Built for private, fast mask verification
          </h2>
          <p className="mt-2 text-sm sm:text-base text-brand-muted">
            Practical controls designed for campus checkpoints, classrooms, and quick browser testing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="card card-interactive p-5 sm:p-6">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/10 border border-brand-primary/25 flex items-center justify-center text-brand-primary mb-4">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-base text-brand-text mb-1.5">{title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
