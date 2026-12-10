import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { ScrambleText } from './MotionPrimitives';
import { LiquidCard } from './LiquidCard';

const FAQS = [
  {
    q: 'Is my video stored?',
    a: 'No. Every webcam frame and uploaded image is processed strictly inside ephemeral client memory in your browser. Zero video streams, screenshots, or facial biometric data are ever saved to disk or transmitted to any server.',
  },
  {
    q: 'Which model is used?',
    a: 'Mask Zone AI combines a depthwise-separable MobileNet v2 TensorFlow.js classifier with a real-time spatial facial ROI biometric analyzer (checking cheek-to-airway chromatic disparity and edge uniformity) plus a 5-frame temporal smoother.',
  },
  {
    q: 'Does it work on mobile?',
    a: 'Yes. It runs directly in mobile Chrome and Safari with zero installation, includes front/back camera switching and mirror toggle controls, and stacks into a thumb-friendly responsive layout.',
  },
  {
    q: 'How accurate is it?',
    a: 'In our CBSE Class XII Capstone field testing across 420 live gate trials and 213 held-out unseen dataset frames (surgical blue, dark cotton cloth, and N95 masks), the pipeline achieved 96.4% overall accuracy, 95.8% precision, and 97.1% safety recall.',
  },
  {
    q: 'Can it detect multiple faces?',
    a: 'The current single-kiosk prototype localizes and scores the primary centered subject in real time for fast sub-80ms gate throughput. Multi-face parallel bounding-box tracking for crowded queues is documented as Phase 2 in our post-capstone roadmap.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28 relative border-t border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan mb-3">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <ScrambleText text="08 · FREQUENTLY ASKED QUESTIONS" />
          </div>
          <h2 className="text-fluid-h2 text-brand-text">
            Technical answers for <span className="gradient-text">evaluators &amp; visitors.</span>
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <LiquidCard key={idx} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[60px] px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-[28px]"
                >
                  <span className="font-heading font-semibold text-base sm:text-lg text-brand-text">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="shrink-0 w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-brand-cyan"
                  >
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-brand-muted leading-relaxed border-t border-white/[0.07]">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </LiquidCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
