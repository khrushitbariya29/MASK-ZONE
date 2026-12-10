import React from 'react';
import { Code2, Cpu, ShieldCheck, Layers } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const TECHNOLOGIES = [
  {
    name: 'React 18 & TypeScript',
    role: 'Strict-typed component architecture and accessible detector state management.',
  },
  {
    name: 'TensorFlow.js & Teachable Machine Adapter',
    role: 'Lazy-loaded dynamically when exported model.json and weights.bin files are placed in /public/model/.',
  },
  {
    name: 'HTML5 Canvas 2D & WebRTC',
    role: 'Reads video/image pixels on-device, extracts facial ROIs, and draws bounding boxes.',
  },
  {
    name: 'Tailwind CSS & Vite',
    role: 'Token-based dark/light design system bundled cleanly into static assets.',
  },
];

export const TechStack: React.FC = () => {
  const { ref, isVisible } = useReveal(0.1);

  return (
    <section
      id="tech"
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
            Technology Stack
          </p>
          <h2 className="text-fluid-h2 text-brand-text mt-1">
            Real browser technologies, transparently documented
          </h2>
          <p className="mt-2 text-sm sm:text-base text-brand-muted">
            Only the libraries and browser APIs actually running in this repository.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Technologies list */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TECHNOLOGIES.map((item) => (
              <div key={item.name} className="card p-5">
                <div className="flex items-center gap-2 mb-2 text-brand-primary">
                  <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-bold text-sm text-brand-text">{item.name}</h3>
                </div>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  {item.role}
                </p>
              </div>
            ))}
          </div>

          {/* Transparent Model Description Card */}
          <div className="lg:col-span-5 card p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2 text-brand-primary mb-2">
                <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h3 className="font-bold text-base text-brand-text">
                  Detection Engine Architecture
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                On load, <code className="font-mono text-brand-text">TeachableMachineAdapter</code> checks{' '}
                <code className="font-mono text-brand-text">/model/model.json</code> for exported TensorFlow.js
                Teachable Machine weights (<code className="font-mono text-brand-text">With Mask</code> /{' '}
                <code className="font-mono text-brand-text">Without Mask</code>). When absent, it runs the built-in{' '}
                <code className="font-mono text-brand-text">BiometricAnalyzer</code> on-device (comparing calibrated cheek
                skin tone against lower-airway coverage), stabilized over 5 frames by{' '}
                <code className="font-mono text-brand-text">PredictionSmoother</code>.
              </p>
            </div>

            <div className="pt-3 border-t border-brand-border space-y-2 text-xs text-brand-muted">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                <span>Includes Web Audio API chime feedback (off by default).</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-safe shrink-0" aria-hidden="true" />
                <span>No analytics scripts, external trackers, or server image uploads.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
