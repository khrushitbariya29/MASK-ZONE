import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowDown, ShieldCheck, Lock, Zap } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onDemoClick: () => void;
  currentLang: 'en' | 'gu';
  onOpenLogbook?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onDemoClick,
  currentLang,
}) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-10 md:pt-32 md:pb-14 overflow-hidden bg-mesh"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5"
        >
          {/* Compact Capstone & Domain Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono font-medium text-brand-primary">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {currentLang === 'gu'
                ? '૧૦૦% ઓન-ડિવાઇસ ફેસ માસ્ક ડિટેક્શન · CBSE 2026–27'
                : 'On-Device Face Mask Detection · CBSE AI Capstone 2026–27'}
            </span>
          </div>

          {/* Large Apple Display Headline */}
          <h1 className="text-display text-brand-text max-w-4xl mx-auto">
            {currentLang === 'gu' ? (
              <>
                માસ્કની તપાસ. <span className="gradient-text">ત્વરિત અને ખાનગી.</span>
              </>
            ) : (
              <>
                Face mask detection, <span className="gradient-text">private by design.</span>
              </>
            )}
          </h1>

          {/* One Short Supporting Line */}
          <p className="text-fluid-body text-brand-muted max-w-2xl mx-auto">
            {currentLang === 'gu'
              ? 'તમારા બ્રાઉઝરમાં ફોટો અપલોડ કરીને અથવા લાઈવ કેમેરા વડે રિયલ-ટાઇમ ફેસ માસ્ક ચકાસણી કરો.'
              : 'Verify face mask compliance directly in your browser from an uploaded photo or live camera — fast, responsive, and completely on-device.'}
          </p>

          {/* Primary CTA + Glass Secondary CTA */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onDemoClick}
              className="btn-primary w-full xs:w-auto"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{currentLang === 'gu' ? 'ડિટેક્ટર અજમાવો' : 'Try the detector'}</span>
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="btn-secondary w-full xs:w-auto"
            >
              <span>{currentLang === 'gu' ? 'પ્રોજેક્ટ જાણો' : 'Explore project'}</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Concise Privacy / Hardware Chips */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 text-caption text-brand-muted">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-subtle">
              <Lock className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
              <span>No video uploaded</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-subtle">
              <Zap className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
              <span>Real-time browser analysis</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
