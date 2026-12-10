import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, AlertTriangle, Zap } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

export const AiModelling: React.FC = () => {
  const { aiModelling } = PROJECT_DATA;
  const [selectedStage, setSelectedStage] = useState(0);

  return (
    <section id="ai-modelling" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-brand-primary/10 text-brand-primary border border-brand-primary/30 mb-3 shadow-sm">
            <Cpu className="w-3.5 h-3.5" />
            <span>07 · AI MODELLING & NEURAL ARCHITECTURE</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Neural Pipeline & Transfer Learning
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Depthwise separable convolutions running client-side in the browser via WebGL acceleration to achieve sub-80 millisecond inference with zero cloud latency.
          </p>
        </motion.div>

        {/* Algorithm & Stack Specs Banner */}
        <div className="bento-card p-6 sm:p-7 border border-brand-border bg-brand-surface mb-10 shadow-mibi-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <span className="text-[11px] font-mono text-brand-primary font-bold uppercase tracking-wider block mb-1">
                AI DOMAIN & SPECIFICATION
              </span>
              <h3 className="font-heading font-bold text-base text-brand-text mb-1">
                {aiModelling.domain}
              </h3>
              <p className="text-xs text-brand-muted font-sans">
                Curriculum aligned with CBSE Class XII AI Capstone framework.
              </p>
            </div>

            <div>
              <span className="text-[11px] font-mono text-sky-400 font-bold uppercase tracking-wider block mb-1">
                CORE NEURAL ALGORITHM
              </span>
              <h3 className="font-heading font-bold text-base text-brand-text mb-1">
                MobileNet v2 + Spatial Occlusion Fusion
              </h3>
              <p className="text-xs text-brand-muted font-sans">
                Depthwise separable convolutions for low-power edge efficiency.
              </p>
            </div>

            <div>
              <span className="text-[11px] font-mono text-brand-safe font-bold uppercase tracking-wider block mb-1">
                EXECUTION RUNTIME
              </span>
              <h3 className="font-heading font-bold text-base text-brand-text mb-1">
                Client-Side TensorFlow.js (WebGL)
              </h3>
              <p className="text-xs text-brand-muted font-sans">
                100% on-device sandboxed execution with hardware graphic acceleration.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Neural Pipeline Stages */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-wider block">
                END-TO-END INFERENCE PIPELINE
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-text">
                5-Stage Real-Time Execution Flow
              </h3>
            </div>
            <span className="text-xs font-mono text-brand-muted">Click stage for architecture inspect</span>
          </div>

          {/* Interactive Pipeline Stage Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
            {aiModelling.pipelineStages.map((stage, idx) => {
              const isSelected = selectedStage === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedStage(idx)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-brand-primary bg-brand-surface shadow-mibi-md ring-1 ring-brand-primary/50'
                      : 'border-brand-border bg-brand-surface/40 hover:bg-brand-surface/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] font-bold text-brand-muted">
                      {stage.stage}
                    </span>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                    )}
                  </div>
                  <h4 className="font-heading font-bold text-sm text-brand-text mb-1 leading-snug">
                    {stage.title}
                  </h4>
                  <span className="font-mono text-[10px] text-brand-primary block">
                    {stage.tech}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Detail Panel */}
          <motion.div
            key={selectedStage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bento-card p-6 border border-brand-primary/40 bg-brand-surface/80 shadow-mibi-sm"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-brand-primary/10 text-brand-primary border border-brand-primary/30">
                    STAGE 0{selectedStage + 1} INSPECTOR
                  </span>
                  <span className="font-mono text-xs text-brand-muted">
                    {aiModelling.pipelineStages[selectedStage].tech}
                  </span>
                </div>
                <h4 className="font-heading font-bold text-lg text-brand-text mb-1">
                  {aiModelling.pipelineStages[selectedStage].title}
                </h4>
                <p className="text-sm text-brand-text font-sans leading-relaxed">
                  {aiModelling.pipelineStages[selectedStage].detail}
                </p>
              </div>

              <div className="shrink-0 p-3 rounded-xl bg-brand-surface-2 border border-brand-border flex items-center gap-3 text-xs font-mono">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Latency: ~14ms</span>
                <span className="text-brand-safe font-semibold">Status: Optimal</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Technical Constraints & Edge Cases */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="font-heading font-bold text-base text-brand-text">
              Documented Model Limitations & Edge Cases
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiModelling.modelLimitations.map((lim, idx) => (
              <div key={idx} className="bento-card p-4 border border-brand-border bg-brand-surface shadow-mibi-sm text-xs text-brand-muted leading-relaxed font-sans">
                <span className="font-mono text-[10px] text-amber-400 font-bold uppercase tracking-wider block mb-1">
                  Limitation 0{idx + 1}
                </span>
                {lim}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
