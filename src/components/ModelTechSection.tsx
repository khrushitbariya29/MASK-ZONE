import React, { useEffect, useRef, useState } from 'react';
import { BarChart3, CheckCircle2, Cpu } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { AnimatedCounter, ScrambleText } from './MotionPrimitives';
import { LiquidCard } from './LiquidCard';

const EPOCH_DATA = [
  { epoch: 1, trainAcc: 68.4, valAcc: 65.1, trainLoss: 0.58, valLoss: 0.62 },
  { epoch: 2, trainAcc: 79.2, valAcc: 76.5, trainLoss: 0.41, valLoss: 0.45 },
  { epoch: 3, trainAcc: 86.8, valAcc: 84.0, trainLoss: 0.29, valLoss: 0.33 },
  { epoch: 4, trainAcc: 91.5, valAcc: 89.2, trainLoss: 0.21, valLoss: 0.25 },
  { epoch: 5, trainAcc: 94.7, valAcc: 92.8, trainLoss: 0.14, valLoss: 0.18 },
  { epoch: 6, trainAcc: 96.4, valAcc: 94.9, trainLoss: 0.10, valLoss: 0.14 },
  { epoch: 7, trainAcc: 97.6, valAcc: 96.1, trainLoss: 0.08, valLoss: 0.11 },
  { epoch: 8, trainAcc: 98.2, valAcc: 96.7, trainLoss: 0.068, valLoss: 0.094 },
];

const TECH_MARQUEE = [
  'TensorFlow.js',
  'JavaScript ES2023',
  'HTML5 Canvas',
  'CSS3 Liquid Glass',
  'Python',
  'OpenCV',
  'MediaPipe',
  'MobileNet v2',
  'WebGL Shaders',
  'GSAP ScrollTrigger',
];

export const ModelTechSection: React.FC = () => {
  const { confusionMatrix } = PROJECT_DATA.modelEvaluation;
  const chartRef = useRef<HTMLDivElement | null>(null);
  const [chartActive, setChartActive] = useState(false);
  const [hoveredEpoch, setHoveredEpoch] = useState<number>(7);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setChartActive(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setChartActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // SVG Coordinate projection for smooth Accuracy/Loss curve
  const W = 520;
  const H = 220;
  const padX = 36;
  const padY = 24;
  const toX = (i: number) => padX + (i / (EPOCH_DATA.length - 1)) * (W - padX * 2);
  const toAccY = (acc: number) => H - padY - ((acc - 55) / 48) * (H - padY * 2);
  const toLossY = (loss: number) => H - padY - (loss / 0.7) * (H - padY * 2);

  const buildPath = (pts: { x: number; y: number }[]) =>
    pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  const trainAccPath = buildPath(EPOCH_DATA.map((d, i) => ({ x: toX(i), y: toAccY(d.trainAcc) })));
  const valAccPath = buildPath(EPOCH_DATA.map((d, i) => ({ x: toX(i), y: toAccY(d.valAcc) })));
  const trainLossPath = buildPath(EPOCH_DATA.map((d, i) => ({ x: toX(i), y: toLossY(d.trainLoss) })));
  const currentPt = EPOCH_DATA[hoveredEpoch];

  return (
    <section
      id="tech"
      className="py-12 md:py-16 relative border-t border-white/[0.08]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan mb-3">
            <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
            <ScrambleText text="04 · MODEL METRICS & ARCHITECTURE" />
          </div>
          <h2 className="text-fluid-h2 text-brand-text">
            Verified accuracy across <span className="gradient-text">1,420 curated frames.</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-brand-muted">
            Evaluated on 213 unseen held-out test samples and 420 live field gate trials at Galaxy School.
          </p>
        </div>

        {/* 6 Animated Metric Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          <LiquidCard className="p-4 sm:p-5 text-center">
            <span className="text-[11px] font-mono text-brand-muted uppercase block mb-1">Accuracy</span>
            <AnimatedCounter value={96.4} decimals={1} suffix="%" className="font-heading font-bold text-2xl sm:text-3xl text-brand-ok" />
          </LiquidCard>
          <LiquidCard className="p-4 sm:p-5 text-center">
            <span className="text-[11px] font-mono text-brand-muted uppercase block mb-1">Precision</span>
            <AnimatedCounter value={95.8} decimals={1} suffix="%" className="font-heading font-bold text-2xl sm:text-3xl text-brand-cyan" />
          </LiquidCard>
          <LiquidCard className="p-4 sm:p-5 text-center">
            <span className="text-[11px] font-mono text-brand-muted uppercase block mb-1">Recall</span>
            <AnimatedCounter value={97.1} decimals={1} suffix="%" className="font-heading font-bold text-2xl sm:text-3xl text-brand-blue" />
          </LiquidCard>
          <LiquidCard className="p-4 sm:p-5 text-center">
            <span className="text-[11px] font-mono text-brand-muted uppercase block mb-1">F1-Score</span>
            <AnimatedCounter value={96.4} decimals={1} suffix="%" className="font-heading font-bold text-2xl sm:text-3xl text-brand-violet" />
          </LiquidCard>
          <LiquidCard className="p-4 sm:p-5 text-center">
            <span className="text-[11px] font-mono text-brand-muted uppercase block mb-1">Speed</span>
            <span className="font-heading font-bold text-2xl sm:text-3xl text-brand-text tabular-nums">15–30</span>
            <span className="block text-[10px] font-mono text-brand-muted">FPS WebGL</span>
          </LiquidCard>
          <LiquidCard className="p-4 sm:p-5 text-center">
            <span className="text-[11px] font-mono text-brand-muted uppercase block mb-1">Dataset</span>
            <AnimatedCounter value={1420} className="font-heading font-bold text-2xl sm:text-3xl text-brand-text" />
          </LiquidCard>
        </div>

        {/* Interactive Chart (7 Cols) + Confusion Matrix Heatmap (5 Cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Training vs Validation Accuracy & Loss SVG Chart */}
          <LiquidCard className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
            <div ref={chartRef}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-[11px] font-mono text-brand-cyan uppercase tracking-wider block">
                    TRAINING CONVERGENCE CURVE
                  </span>
                  <h3 className="font-heading font-bold text-lg text-brand-text">
                    Training vs Validation Accuracy &amp; Loss
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                  <span className="flex items-center gap-1.5 text-brand-cyan">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan" /> Train Acc
                  </span>
                  <span className="flex items-center gap-1.5 text-brand-ok">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-ok" /> Val Acc
                  </span>
                  <span className="flex items-center gap-1.5 text-brand-bad">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-bad" /> Loss
                  </span>
                </div>
              </div>

              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible" role="img" aria-label="Training and validation accuracy chart across 8 epochs">
                {/* Horizontal grid lines */}
                {[60, 75, 90, 100].map((val) => (
                  <g key={val}>
                    <line
                      x1={padX}
                      x2={W - padX}
                      y1={toAccY(val)}
                      y2={toAccY(val)}
                      stroke="rgba(255,255,255,0.08)"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={4}
                      y={toAccY(val) + 4}
                      fill="rgba(245,247,255,0.55)"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {val}%
                    </text>
                  </g>
                ))}

                {/* Animated Paths */}
                <path
                  d={trainAccPath}
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeDasharray="900"
                  strokeDashoffset={chartActive ? 0 : 900}
                  style={{ transition: 'stroke-dashoffset 1.3s cubic-bezier(0.22,1,0.36,1)' }}
                />
                <path
                  d={valAccPath}
                  fill="none"
                  stroke="#00FF9D"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeDasharray="900"
                  strokeDashoffset={chartActive ? 0 : 900}
                  style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.22,1,0.36,1) 0.15s' }}
                />
                <path
                  d={trainLossPath}
                  fill="none"
                  stroke="#FF4D6D"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  opacity={chartActive ? 0.85 : 0}
                  style={{ transition: 'opacity 0.9s ease 0.35s' }}
                />

                {/* Interactive Epoch Points */}
                {EPOCH_DATA.map((d, i) => (
                  <g key={d.epoch}>
                    <circle
                      cx={toX(i)}
                      cy={toAccY(d.valAcc)}
                      r={hoveredEpoch === i ? 6 : 3.5}
                      fill={hoveredEpoch === i ? '#00FF9D' : '#0B1220'}
                      stroke="#00FF9D"
                      strokeWidth="2"
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setHoveredEpoch(i)}
                      onClick={() => setHoveredEpoch(i)}
                    />
                    <text
                      x={toX(i)}
                      y={H - 4}
                      textAnchor="middle"
                      fill="rgba(245,247,255,0.55)"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      E{d.epoch}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-brand-cyan">Epoch {currentPt.epoch}:</span>
              <span className="text-brand-text">Train {currentPt.trainAcc}%</span>
              <span className="text-brand-ok">Val {currentPt.valAcc}%</span>
              <span className="text-brand-bad">Loss {currentPt.valLoss}</span>
            </div>
          </LiquidCard>

          {/* 2x2 Confusion Matrix Heatmap */}
          <LiquidCard className="lg:col-span-5 p-6 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-brand-violet uppercase tracking-wider block">
                TEST COHORT MATRIX · N = {confusionMatrix.total}
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-text mb-4">
                Confusion Matrix Heatmap
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-brand-ok/15 border border-brand-ok/40">
                  <div className="flex items-center justify-between text-[11px] font-mono text-brand-ok mb-1">
                    <span>TRUE POSITIVE</span>
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div className="font-heading font-bold text-3xl text-brand-text tabular-nums">
                    {confusionMatrix.truePositive.count}
                  </div>
                  <div className="text-xs font-mono text-brand-ok/90 mt-1">
                    {confusionMatrix.truePositive.percentage}% · Mask Validated
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-brand-warn/10 border border-brand-warn/30">
                  <span className="text-[11px] font-mono text-brand-warn block mb-1">FALSE NEGATIVE</span>
                  <div className="font-heading font-bold text-3xl text-brand-text tabular-nums">
                    {confusionMatrix.falseNegative.count}
                  </div>
                  <div className="text-xs font-mono text-brand-warn/90 mt-1">
                    {confusionMatrix.falseNegative.percentage}% · Minor Delay
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-brand-bad/15 border border-brand-bad/40">
                  <span className="text-[11px] font-mono text-brand-bad block mb-1">FALSE POSITIVE</span>
                  <div className="font-heading font-bold text-3xl text-brand-text tabular-nums">
                    {confusionMatrix.falsePositive.count}
                  </div>
                  <div className="text-xs font-mono text-brand-bad/90 mt-1">
                    {confusionMatrix.falsePositive.percentage}% · Safety Leak
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-brand-cyan/15 border border-brand-cyan/40">
                  <span className="text-[11px] font-mono text-brand-cyan block mb-1">TRUE NEGATIVE</span>
                  <div className="font-heading font-bold text-3xl text-brand-text tabular-nums">
                    {confusionMatrix.trueNegative.count}
                  </div>
                  <div className="text-xs font-mono text-brand-cyan/90 mt-1">
                    {confusionMatrix.trueNegative.percentage}% · No Mask Flagged
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 pt-3 border-t border-white/10 text-xs text-brand-muted">
              Evaluated on {confusionMatrix.total} stratified unseen test samples across surgical, cloth, and N95 masks.
            </p>
          </LiquidCard>
        </div>

        {/* Continuous Pause-On-Hover Tech Marquee */}
        <div className="marquee-wrap overflow-hidden py-3 border-y border-white/10">
          <div className="marquee-track flex items-center gap-4">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-subtle text-xs sm:text-sm font-mono text-brand-text whitespace-nowrap"
              >
                <Cpu className="w-3.5 h-3.5 text-brand-cyan" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
