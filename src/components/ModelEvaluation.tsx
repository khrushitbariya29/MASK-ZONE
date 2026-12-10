import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, AlertTriangle, Award, Info } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

export const ModelEvaluation: React.FC = () => {
  const { modelEvaluation } = PROJECT_DATA;
  const { confusionMatrix } = modelEvaluation;
  const [hoveredCell, setHoveredCell] = useState<string | null>(null);

  const getCellExplanation = () => {
    switch (hoveredCell) {
      case 'tp':
        return 'True Positive (106 frames): Model correctly identified compliant students wearing masks and granted immediate entry.';
      case 'fn':
        return 'False Negative (3 frames): Model temporarily prompted a student to adjust a slipping mask. Minor 2-second delay.';
      case 'fp':
        return 'False Positive (4 frames): Model misclassified an unmasked visitor due to low-light coastal shadows. Safety risk: 1.9%.';
      case 'tn':
        return 'True Negative (100 frames): Model correctly caught unmasked entrants and sounded the friendly reminder chime.';
      default:
        return 'Hover over any quadrant above to inspect real-world operational impact and field test breakdown.';
    }
  };

  return (
    <section id="model-evaluation" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-brand-safe/10 text-brand-safe border border-brand-safe/30 mb-3 shadow-sm">
            <Target className="w-3.5 h-3.5" />
            <span>08 · MODEL EVALUATION & PERFORMANCE</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Empirical Validation & Confusion Matrix
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Rigorous mathematical verification against unseen test sets and 420 real-world campus deployment trials adhering to CBSE evaluation standards.
          </p>
        </motion.div>

        {/* 4 Summary Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {modelEvaluation.summaryMetrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bento-card p-5 sm:p-6 border border-brand-border bg-brand-surface shadow-mibi-sm text-center"
            >
              <span className="font-mono text-xs text-brand-muted uppercase tracking-wider block mb-1">
                {metric.label}
              </span>
              <span className={`text-3xl sm:text-4xl font-heading font-bold ${metric.color} block my-1`}>
                {metric.value}
              </span>
              <span className="text-[11px] font-sans text-brand-muted block">
                {metric.desc}
              </span>
            </motion.div>
          ))}
        </div>

        {/* 2-Column Bento: Confusion Matrix + Real-World vs Training Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          
          {/* 2×2 Interactive Confusion Matrix (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bento-card p-6 sm:p-7 border border-brand-border bg-brand-surface shadow-mibi-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-wider block">
                  STATISTICAL CONTINGENCY MATRIX
                </span>
                <h3 className="font-heading font-bold text-lg text-brand-text">
                  2×2 Classification Confusion Matrix
                </h3>
              </div>
              <span className="text-xs font-mono text-brand-muted">N = {confusionMatrix.total} Unseen Test Samples</span>
            </div>

            {/* Matrix Visual Grid */}
            <div className="mt-4">
              {/* Header Columns */}
              <div className="grid grid-cols-2 gap-3 text-center mb-2 font-mono text-xs font-bold text-brand-muted">
                <span>PREDICTED: MASK ON</span>
                <span>PREDICTED: NO MASK</span>
              </div>

              {/* Row 1: Actual Mask */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {/* True Positive */}
                  <div
                    onMouseEnter={() => setHoveredCell('tp')}
                    onMouseLeave={() => setHoveredCell(null)}
                    className="p-4 sm:p-5 rounded-2xl border border-brand-safe/40 bg-brand-safe/10 transition-all hover:ring-2 hover:ring-brand-safe cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs font-bold text-brand-safe">TRUE POSITIVE (TP)</span>
                      <CheckCircle2 className="w-4 h-4 text-brand-safe" />
                    </div>
                    <span className="text-2xl sm:text-3xl font-heading font-bold text-brand-safe">
                      {confusionMatrix.truePositive.count}
                    </span>
                    <span className="text-[11px] font-mono text-brand-muted block mt-1">
                      {confusionMatrix.truePositive.percentage}% of total · Correct Mask
                    </span>
                  </div>

                  {/* False Negative */}
                  <div
                    onMouseEnter={() => setHoveredCell('fn')}
                    onMouseLeave={() => setHoveredCell(null)}
                    className="p-4 sm:p-5 rounded-2xl border border-amber-500/40 bg-amber-500/10 transition-all hover:ring-2 hover:ring-amber-500 cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs font-bold text-amber-400">FALSE NEGATIVE (FN)</span>
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                    </div>
                    <span className="text-2xl sm:text-3xl font-heading font-bold text-amber-400">
                      {confusionMatrix.falseNegative.count}
                    </span>
                    <span className="text-[11px] font-mono text-brand-muted block mt-1">
                      {confusionMatrix.falseNegative.percentage}% of total · Minor Delay
                    </span>
                  </div>
                </div>

                {/* Row 2: Actual No Mask */}
                <div className="grid grid-cols-2 gap-3">
                  {/* False Positive */}
                  <div
                    onMouseEnter={() => setHoveredCell('fp')}
                    onMouseLeave={() => setHoveredCell(null)}
                    className="p-4 sm:p-5 rounded-2xl border border-rose-500/40 bg-rose-500/10 transition-all hover:ring-2 hover:ring-rose-500 cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs font-bold text-rose-400">FALSE POSITIVE (FP)</span>
                      <AlertTriangle className="w-4 h-4 text-rose-400" />
                    </div>
                    <span className="text-2xl sm:text-3xl font-heading font-bold text-rose-400">
                      {confusionMatrix.falsePositive.count}
                    </span>
                    <span className="text-[11px] font-mono text-brand-muted block mt-1">
                      {confusionMatrix.falsePositive.percentage}% of total · Safety Risk
                    </span>
                  </div>

                  {/* True Negative */}
                  <div
                    onMouseEnter={() => setHoveredCell('tn')}
                    onMouseLeave={() => setHoveredCell(null)}
                    className="p-4 sm:p-5 rounded-2xl border border-sky-500/40 bg-sky-500/10 transition-all hover:ring-2 hover:ring-sky-500 cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs font-bold text-sky-400">TRUE NEGATIVE (TN)</span>
                      <CheckCircle2 className="w-4 h-4 text-sky-400" />
                    </div>
                    <span className="text-2xl sm:text-3xl font-heading font-bold text-sky-400">
                      {confusionMatrix.trueNegative.count}
                    </span>
                    <span className="text-[11px] font-mono text-brand-muted block mt-1">
                      {confusionMatrix.trueNegative.percentage}% of total · Blocked Entry
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Quadrant Impact Tooltip */}
            <div className="mt-4 p-3 rounded-xl bg-brand-surface-2/50 border border-brand-border/60 flex items-center gap-2 text-xs font-mono text-brand-muted">
              <Info className="w-3.5 h-3.5 text-brand-primary shrink-0" />
              <span className="text-brand-text">{getCellExplanation()}</span>
            </div>

            {/* Matrix Mathematical Formula Footer */}
            <div className="mt-4 pt-3.5 border-t border-brand-border/60 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-brand-muted">
              <span>Accuracy Formula = (TP + TN) / Total = (106 + 100) / 213</span>
              <span className="text-brand-safe font-bold font-mono">= 96.7% Test Set Accuracy</span>
            </div>
          </motion.div>

          {/* Performance Comparison (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bento-card p-6 sm:p-7 border border-brand-border bg-brand-surface shadow-mibi-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-brand-primary" />
                <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text">
                  Validation vs Field Performance
                </h3>
              </div>

              <p className="text-xs text-brand-muted leading-relaxed font-sans mb-5">
                Evaluation results demonstrate strong generalization from training simulations to live camera streams with minimal loss disparity.
              </p>

              <div className="space-y-4 font-sans">
                {modelEvaluation.performanceComparison.map((row, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-brand-border bg-brand-surface-2/40 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-semibold text-xs text-brand-text">{row.dataset}</span>
                      <span className="font-mono text-xs font-bold text-brand-safe">{row.accuracy}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-brand-muted">
                      <span>Categorical Loss: {row.loss}</span>
                      <span className="text-brand-primary">{row.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-border/60 text-xs font-mono text-brand-muted flex items-center justify-between">
              <span>Benchmark: CBSE Class XII Capstone</span>
              <span className="text-brand-safe font-semibold">Ready for Deployment</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
