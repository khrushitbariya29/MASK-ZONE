import React, { useRef } from 'react';

interface LiquidCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  onClick?: () => void;
}

/**
 * VisionOS Liquid Glass Card with dynamic pointer specular highlight
 * and optional lightweight 3D tilt (respects prefers-reduced-motion).
 */
export const LiquidCard: React.FC<LiquidCardProps> = ({
  children,
  className = '',
  tilt = false,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);

    if (tilt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      el.style.transform = `perspective(900px) rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(px * 3.5).toFixed(2)}deg) translateY(-3px)`;
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (tilt) {
      el.style.transform = '';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={`liquid-card ${className}`}
    >
      {children}
    </div>
  );
};
