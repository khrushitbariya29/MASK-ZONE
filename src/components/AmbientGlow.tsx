import React from 'react';

/**
 * Lightweight static ambient gradient orbs (GPU-friendly, zero continuous scroll/timer overhead).
 */
export const AmbientGlow: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none -z-20 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute -top-24 left-1/4 w-[460px] h-[360px] rounded-full opacity-20 dark:opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[35%] right-[8%] w-[420px] h-[340px] rounded-full opacity-15 dark:opacity-12 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-2) 0%, transparent 70%)' }}
      />
    </div>
  );
};
