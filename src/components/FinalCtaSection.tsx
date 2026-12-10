import React, { useRef } from 'react';
import { Camera, FileText } from 'lucide-react';
import { MagneticButton } from './MotionPrimitives';

interface FinalCtaProps {
  onStartDemo: () => void;
  onOpenLogbook?: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaProps> = ({ onStartDemo, onOpenLogbook }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const spawnBurst = (e: React.MouseEvent<HTMLElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const originX = e.clientX - rect.left;
    const originY = e.clientY - rect.top;
    const colors = ['#00E5FF', '#2979FF', '#7C4DFF', '#00FF9D'];

    const sparks = Array.from({ length: 24 }, (_, idx) => {
      const angle = (idx / 24) * Math.PI * 2 + Math.random() * 0.25;
      const speed = 1.8 + Math.random() * 3.4;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: colors[idx % colors.length],
        r: 1.5 + Math.random() * 2,
      };
    });

    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const s of sparks) {
        if (s.life <= 0) continue;
        alive = true;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.032;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (alive) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <section className="py-16 md:py-24 relative">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          onMouseEnter={spawnBurst}
          className="relative rounded-[32px] overflow-hidden p-8 sm:p-12 md:p-16 text-center border border-white/15"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(0, 229, 255, 0.22), transparent 55%), radial-gradient(circle at 80% 80%, rgba(124, 77, 255, 0.25), transparent 55%), rgba(11, 18, 32, 0.85)',
            boxShadow: '0 24px 80px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          }}
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full glass-subtle text-xs font-mono text-brand-cyan">
              READY IN ONE CLICK · ZERO SERVER UPLOAD
            </span>
            <h2 className="text-display text-brand-text">
              Try <span className="gradient-text">Mask Zone AI</span> Now
            </h2>
            <p className="text-fluid-body text-brand-muted">
              Experience live on-device computer vision and inspect the complete CBSE Class XII AI Capstone Project Logbook.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton
                type="button"
                onClick={onStartDemo}
                className="btn-primary !px-8 !py-4 !text-sm sm:!text-base"
              >
                <Camera className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                <span>Launch Live Detector</span>
              </MagneticButton>
              {onOpenLogbook && (
                <button
                  type="button"
                  onClick={onOpenLogbook}
                  className="btn-secondary !px-7 !py-4 !text-sm sm:!text-base"
                >
                  <FileText className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                  <span>View Official Logbook</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
