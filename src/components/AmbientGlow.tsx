import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export const AmbientGlow: React.FC = () => {
  const [isTouch, setIsTouch] = useState(false);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Smooth springs for liquid-like trailing movement
  const springX = useSpring(mouseX, { stiffness: 120, damping: 25, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 25, mass: 0.5 });

  useEffect(() => {
    // Detect if device supports touch
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (isTouch) {
    return (
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        {/* Soft static glowing orbs for mobile */}
        <div className="absolute top-[10%] left-[10%] w-[320px] h-[320px] rounded-full bg-brand-primary/8 blur-[100px]" />
        <div className="absolute top-[60%] right-[10%] w-[350px] h-[350px] rounded-full bg-brand-primary-2/8 blur-[120px]" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
      {/* Dynamic Cursor Spotlight that follows user's mouse */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-brand-primary/10 via-brand-primary-2/8 to-transparent blur-[120px] will-change-transform"
      />

      {/* Secondary Ambient Drifting Orbs */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -50, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[20%] left-[15%] w-[450px] h-[450px] rounded-full bg-teal-500/6 blur-[130px]"
      />

      <motion.div
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 40, -30, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[65%] right-[12%] w-[500px] h-[500px] rounded-full bg-sky-500/6 blur-[140px]"
      />
    </div>
  );
};
