import React from 'react';
import { Camera, ArrowDown, ShieldCheck, Lock, Zap } from 'lucide-react';

interface HeroProps {
  onStartDetection: () => void;
  onLearnMore: () => void;
  currentLang: 'en' | 'gu';
}

export const Hero: React.FC<HeroProps> = ({
  onStartDetection,
  onLearnMore,
  currentLang,
}) => {
  const trustChips = [
    {
      icon: ShieldCheck,
      label: currentLang === 'gu' ? 'ડિવાઇસ પર ચાલે છે' : 'Runs on-device',
    },
    {
      icon: Lock,
      label: currentLang === 'gu' ? 'કોઈ વિડિઓ અપલોડ નહીં' : 'No video uploaded',
    },
    {
      icon: Zap,
      label: currentLang === 'gu' ? 'રિયલ-ટાઇમ પરિણામ' : 'Real-time',
    },
  ];

  return (
    <section
      id="home"
      className="pt-8 pb-6 sm:pt-10 sm:pb-8 md:pt-12 md:pb-10 border-b border-brand-border/60 animate-enter"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Compact Eyebrow */}
        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-primary mb-3">
          {currentLang === 'gu'
            ? 'બ્રાઉઝર-આધારિત કમ્પ્યુટર વિઝન'
            : '100% In-Browser Face Mask Detection'}
        </p>

        {/* Single H1 */}
        <h1 className="text-fluid-h1 text-brand-text max-w-3xl mx-auto">
          {currentLang === 'gu' ? (
            <>
              ચહેરા પર માસ્ક છે કે નહીં, <span className="text-brand-primary">તરત જ તપાસો.</span>
            </>
          ) : (
            <>
              Detect face masks <span className="text-brand-primary">instantly</span> in your browser.
            </>
          )}
        </h1>

        {/* One Subline */}
        <p className="mt-3 sm:mt-4 text-fluid-body text-brand-muted max-w-2xl mx-auto">
          {currentLang === 'gu'
            ? 'ફોટો અપલોડ કરો અથવા લાઇવ કેમેરા વાપરો. બધું જ વિશ્લેષણ સીધું તમારા ડિવાઇસ પર થાય છે — કોઈ વિડિઓ સર્વર પર જતો નથી.'
            : 'Upload a photo or start your webcam for private, real-time mask detection powered by on-device computer vision and TensorFlow.js.'}
        </p>

        {/* Two Action Buttons */}
        <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStartDetection}
            className="btn-primary w-full xs:w-auto"
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>{currentLang === 'gu' ? 'તપાસ શરૂ કરો' : 'Start Detection'}</span>
          </button>

          <button
            type="button"
            onClick={onLearnMore}
            className="btn-secondary w-full xs:w-auto"
          >
            <span>{currentLang === 'gu' ? 'વધુ જાણો' : 'Learn More'}</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3 Compact Trust Chips */}
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3" aria-label="Privacy and speed guarantees">
          {trustChips.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-surface border border-brand-border text-xs font-medium text-brand-text"
            >
              <Icon className="w-3.5 h-3.5 text-brand-primary shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
