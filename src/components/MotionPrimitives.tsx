import React, { useEffect, useRef, useState } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·';

export const ScrambleText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const [display, setDisplay] = useState(text);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasPlayed = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayed.current) {
          hasPlayed.current = true;
          let frame = 0;
          const totalFrames = 14;
          const interval = window.setInterval(() => {
            frame += 1;
            const revealCount = Math.floor((frame / totalFrames) * text.length);
            const next = text
              .split('')
              .map((ch, idx) => {
                if (ch === ' ' || idx < revealCount) return ch;
                return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
              })
              .join('');
            setDisplay(next);
            if (frame >= totalFrames) {
              setDisplay(text);
              window.clearInterval(interval);
            }
          }, 28);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  return (
    <span ref={elRef} className={className}>
      {display}
    </span>
  );
};

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  className = '',
}) => {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1100;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCurrent(value * eased);
            if (p < 1) {
              requestAnimationFrame(step);
            } else {
              setCurrent(value);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  const formatted =
    decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.22,
  onClick,
  ...rest
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn || window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = btn.getBoundingClientRect();
    const dx = Math.max(-7, Math.min(7, (e.clientX - (rect.left + rect.width / 2)) * strength));
    const dy = Math.max(-7, Math.min(7, (e.clientY - (rect.top + rect.height / 2)) * strength));
    btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    if (btnRef.current) {
      btnRef.current.style.transform = '';
    }
  };

  return (
    <button
      ref={btnRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
};
