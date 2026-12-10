import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Sun, Moon, Sparkles, CheckCircle2 } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

export const DataExploration: React.FC = () => {
  const { dataExploration } = PROJECT_DATA;
  const [activeTab, setActiveTab] = useState<'class' | 'lighting' | 'material'>('class');

  return (
    <section id="data-exploration" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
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
            <BarChart3 className="w-3.5 h-3.5" />
            <span>06 · DATA EXPLORATION & LABORATORY</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Visualizing Dataset Distribution & Balance
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Rigorous statistical analysis of 1,420 curated frames to ensure balanced class distributions and eliminate algorithmic bias across real-world campus scenarios.
          </p>
        </motion.div>

        {/* Top Summary Metric Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card p-4 sm:p-5 border-brand-border bg-brand-surface shadow-mibi-sm text-center"
          >
            <span className="font-mono text-xs text-brand-muted uppercase block mb-1">Total Dataset</span>
            <span className="text-2xl sm:text-3xl font-heading font-bold text-brand-text">1,420</span>
            <span className="text-[11px] font-mono text-brand-primary block mt-1">Annotated Frames</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="bento-card p-4 sm:p-5 border-brand-border bg-brand-surface shadow-mibi-sm text-center"
          >
            <span className="font-mono text-xs text-brand-muted uppercase block mb-1">Class Balance</span>
            <span className="text-2xl sm:text-3xl font-heading font-bold text-brand-safe">51.3% / 48.7%</span>
            <span className="text-[11px] font-mono text-brand-safe block mt-1">Near Perfect Symmetry</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bento-card p-4 sm:p-5 border-brand-border bg-brand-surface shadow-mibi-sm text-center"
          >
            <span className="font-mono text-xs text-brand-muted uppercase block mb-1">Lighting Scenarios</span>
            <span className="text-2xl sm:text-3xl font-heading font-bold text-amber-400">3 Conditions</span>
            <span className="text-[11px] font-mono text-amber-400 block mt-1">Sun, Indoor, Low-Light</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="bento-card p-4 sm:p-5 border-brand-border bg-brand-surface shadow-mibi-sm text-center"
          >
            <span className="font-mono text-xs text-brand-muted uppercase block mb-1">Train / Val / Test</span>
            <span className="text-2xl sm:text-3xl font-heading font-bold text-brand-primary">70 / 15 / 15</span>
            <span className="text-[11px] font-mono text-brand-primary block mt-1">Standard ML Partition</span>
          </motion.div>
        </div>

        {/* Interactive Exploration Laboratory Card */}
        <div className="bento-card p-6 sm:p-8 border border-brand-border bg-brand-surface mb-8 shadow-mibi-sm">
          {/* Tab Selector */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-brand-border/60">
            <div>
              <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-wider block">
                EXPLORATION MODULE
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-text">
                Dataset Composition Breakdown
              </h3>
            </div>

            <div className="inline-flex flex-wrap rounded-2xl bg-[var(--surface-solid)] p-1 border border-[var(--border)]">
              <button
                type="button"
                onClick={() => setActiveTab('class')}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeTab === 'class'
                    ? 'bg-brand-primary text-white shadow-apple-sm'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                Class Split
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('lighting')}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeTab === 'lighting'
                    ? 'bg-brand-primary text-white shadow-apple-sm'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                Lighting Conditions
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('material')}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeTab === 'material'
                    ? 'bg-brand-primary text-white shadow-apple-sm'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                Mask Materials
              </button>
            </div>
          </div>

          {/* Active Tab Visualisation Content */}
          {activeTab === 'class' && (
            <div className="space-y-6">
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
                A common pitfall in computer vision is class imbalance, leading to high false positives. Our dataset contains an equitable balance of 728 mask-compliant frames and 692 unmasked frames.
              </p>

              <div className="space-y-4">
                {dataExploration.classSplit.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-brand-text font-semibold flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        {item.label}
                      </span>
                      <span className="text-brand-muted">{item.count} samples ({item.percentage}%)</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-brand-surface-2 overflow-hidden border border-brand-border/60">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Visual Split Ratio Graphic */}
              <div className="p-4 rounded-xl bg-brand-surface-2/40 border border-brand-border/60 flex items-center justify-between text-xs font-mono text-brand-muted">
                <span>Class Ratio: 1 : 0.95</span>
                <span className="text-brand-safe font-semibold">Zero Synthetic Resampling Needed</span>
              </div>
            </div>
          )}

          {activeTab === 'lighting' && (
            <div className="space-y-6">
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
                Campus gates transition between bright morning sunlight, overcast afternoons, and dim interior entry foyers. Training data explicitly models these 3 lux environments.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dataExploration.lightingSplit.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-brand-border bg-brand-surface-2/30 space-y-2">
                    <div className="flex items-center justify-between">
                      {idx === 0 ? (
                        <Sun className="w-5 h-5 text-amber-400" />
                      ) : idx === 1 ? (
                        <Sparkles className="w-5 h-5 text-sky-400" />
                      ) : (
                        <Moon className="w-5 h-5 text-indigo-400" />
                      )}
                      <span className="font-mono text-xs font-bold text-brand-text">{item.percentage}%</span>
                    </div>
                    <h4 className="font-heading font-semibold text-sm text-brand-text">{item.condition}</h4>
                    <span className="font-mono text-xs text-brand-muted block">{item.samples} Frames</span>
                    <div className="h-2 w-full rounded-full bg-brand-surface-2 overflow-hidden mt-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'material' && (
            <div className="space-y-6">
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
                Students utilize diverse protective coverings. Our dataset incorporates blue surgical masks, custom dark fabric/cotton masks, and particulate respirators (N95/KN95) to prevent texture bias.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dataExploration.maskMaterialSplit.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-brand-border bg-brand-surface-2/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="w-3 h-3 rounded-full bg-brand-primary" />
                      <span className="font-mono text-xs font-bold text-brand-primary">{item.percentage}%</span>
                    </div>
                    <h4 className="font-heading font-semibold text-sm text-brand-text">{item.material}</h4>
                    <span className="font-mono text-xs text-brand-muted block">{item.samples} Frames</span>
                    <div className="h-2 w-full rounded-full bg-brand-surface-2 overflow-hidden mt-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-brand-primary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Data Cleaning & Preprocessing Pipeline (4 Bento Cards) */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-wider block">
                DATA CLEANING & NORMALIZATION PIPELINE
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-text">
                4-Stage Data Preparation Protocol
              </h3>
            </div>
            <span className="text-xs font-mono text-brand-muted">Input Resolution: 224×224</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dataExploration.cleaningPipeline.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="bento-card p-5 border border-brand-border bg-brand-surface shadow-mibi-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-brand-primary px-2 py-0.5 rounded bg-brand-primary/10 border border-brand-primary/20">
                    STEP 0{idx + 1}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-brand-safe" />
                </div>
                <h4 className="font-heading font-bold text-sm text-brand-text mb-1.5">{step.step}</h4>
                <p className="text-xs text-brand-muted leading-relaxed font-sans">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
