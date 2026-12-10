import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const start = performance.now();
    const duration = 850; // Crisp < 1s curtain wipe so hero is never blocked long
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Cubic ease out counter
      const eased = 1 - Math.pow(1 - progress, 3);
      setPercent(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#070B14] text-[#F5F7FF] select-none"
          aria-hidden="true"
        >
          {/* SVG Shield + Mask Vector Path Drawing */}
          <div className="relative flex flex-col items-center gap-6">
            <svg
              width="88"
              height="88"
              viewBox="0 0 88 88"
              fill="none"
              className="drop-shadow-[0_0_24px_rgba(0,229,255,0.35)]"
            >
              <defs>
                <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00E5FF" />
                  <stop offset="50%" stopColor="#2979FF" />
                  <stop offset="100%" stopColor="#7C4DFF" />
                </linearGradient>
              </defs>
              {/* Outer Shield Path */}
              <motion.path
                d="M44 8L74 20V42C74 60.5 61.2 76.2 44 80C26.8 76.2 14 60.5 14 42V20L44 8Z"
                stroke="url(#preloaderGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Inner Mask Contour */}
              <motion.path
                d="M27 42C27 38 34 35 44 35C54 35 61 38 61 42V48C61 55.5 53.5 60 44 60C34.5 60 27 55.5 27 48V42Z"
                stroke="#00FF9D"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <div className="text-center space-y-1.5">
              <div className="font-heading font-bold text-lg tracking-tight">
                MASK ZONE <span className="gradient-text">AI</span>
              </div>
              <div className="font-mono text-xs text-brand-cyan tracking-widest tabular-nums">
                INITIALIZING VISION PIPELINE · {percent}%
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
