import React from 'react';
import { Camera, ScanFace, Cpu, CheckCircle2 } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const STEPS = [
  {
    step: '01',
    icon: Camera,
    title: 'Capture',
    desc: 'Load an image file or start your browser webcam stream at up to 15 FPS.',
  },
  {
    step: '02',
    icon: ScanFace,
    title: 'Detect face',
    desc: 'Locate the facial portrait box and calibrate reference cheek skin tone.',
  },
  {
    step: '03',
    icon: Cpu,
    title: 'Classify',
    desc: 'Evaluate lower-airway coverage with TensorFlow.js weights or local ROI pixel analysis.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Result',
    desc: 'Render bounding box, status badge, confidence percentage, and optional alert tone.',
  },
];

export const HowItWorks: React.FC = () => {
  const { ref, isVisible } = useReveal(0.1);

  return (
    <section id="how-it-works" className="py-12 sm:py-16 border-t border-brand-border/70">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-primary">
            Workflow
          </p>
          <h2 className="text-fluid-h2 text-brand-text mt-1">How detection works</h2>
          <p className="mt-2 text-sm sm:text-base text-brand-muted">
            Four client-side steps from image capture to smoothed compliance output.
          </p>
        </div>

        {/* Vertical on mobile, 4-column horizontal stepper on desktop */}
        <ol className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-5">
          {STEPS.map(({ step, icon: Icon, title, desc }) => (
            <li
              key={step}
              className="card p-5 sm:p-6 flex md:flex-col items-start gap-4 md:gap-3"
            >
              <div className="flex items-center gap-3 md:w-full md:justify-between shrink-0">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/10 border border-brand-primary/25 flex items-center justify-center text-brand-primary">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-bold text-brand-muted px-2 py-0.5 rounded bg-brand-surface-2 border border-brand-border hidden md:inline-block">
                  STEP {step}
                </span>
              </div>

              <div>
                <span className="font-mono text-xs font-bold text-brand-primary md:hidden block mb-0.5">
                  STEP {step}
                </span>
                <h3 className="font-bold text-base text-brand-text mb-1">{title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
