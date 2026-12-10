import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, ShieldCheck, Lock, Eye, Minimize2, Scale, ChevronRight } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { Modal } from './Modal';
import { PlaceholderBlock } from './PlaceholderBlock';

export const DataEthics: React.FC = () => {
  const [selectedEthic, setSelectedEthic] = useState<{ title: string; summary: string } | null>(null);

  const ethicIcons: Record<string, React.ReactNode> = {
    Privacy: <Lock className="w-4 h-4 text-brand-primary" />,
    Transparency: <Eye className="w-4 h-4 text-sky-400" />,
    Security: <ShieldCheck className="w-4 h-4 text-brand-safe" />,
    'Data Minimisation': <Minimize2 className="w-4 h-4 text-amber-400" />,
    'Potential Bias': <Scale className="w-4 h-4 text-purple-400" />,
  };

  return (
    <section id="data" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Motion Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-brand-primary/10 text-brand-primary border border-brand-primary/30 mb-3 shadow-sm">
            <Database className="w-3.5 h-3.5" />
            <span>05 · DATA & ETHICAL SOURCING</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Ethical data governance and collection.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Computer vision models reflect the fairness of their training data. Our data acquisition strategy prioritizes informed consent, student privacy, and fairness.
          </p>
        </motion.div>

        {/* Data Plan: Desktop Table & Mobile Stacked Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="font-heading font-semibold text-base sm:text-lg text-brand-text">
              Data Acquisition Matrix
            </h3>
            <span className="text-xs font-mono text-brand-muted">Source: AI Project Logbook</span>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-brand-border bento-card shadow-mibi-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-brand-border bg-brand-surface-2/60 text-xs font-mono text-brand-muted uppercase">
                  <th className="py-3.5 px-5">Need Level</th>
                  <th className="py-3.5 px-5">Source</th>
                  <th className="py-3.5 px-5">Owner</th>
                  <th className="py-3.5 px-5">Permission</th>
                  <th className="py-3.5 px-5">Ethics Principles Addressed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/60 font-sans">
                {PROJECT_DATA.dataPlan.map((row, idx) => (
                  <tr key={idx} className="hover:bg-brand-surface-2/30 transition-colors">
                    <td className="py-3.5 px-5 font-semibold text-brand-text">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono bg-brand-primary/10 text-brand-primary border border-brand-primary/30">
                        {row.need}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-brand-text font-medium">{row.source}</td>
                    <td className="py-3.5 px-5 text-brand-muted">{row.owner}</td>
                    <td className="py-3.5 px-5">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-safe font-mono">
                        ✓ {row.permission}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-xs text-brand-muted">
                      <div className="flex flex-wrap gap-1.5">
                        {row.ethics.map((item, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-full bg-brand-surface border border-brand-border text-[11px]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards View */}
          <div className="grid grid-cols-1 gap-3.5 md:hidden">
            {PROJECT_DATA.dataPlan.map((row, idx) => (
              <div key={idx} className="bento-card p-5 border border-brand-border shadow-mibi-sm">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-brand-primary/10 text-brand-primary border border-brand-primary/30">
                    {row.need}
                  </span>
                  <span className="text-xs font-mono text-brand-safe font-semibold">
                    Permission: {row.permission}
                  </span>
                </div>
                <div className="text-sm font-semibold text-brand-text mb-1">
                  Source: {row.source}
                </div>
                <div className="text-xs text-brand-muted mb-2.5">Owner: {row.owner}</div>
                <div className="pt-2.5 border-t border-brand-border/60">
                  <span className="text-[11px] font-mono text-brand-muted block mb-1">
                    Ethics Addressed:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {row.ethics.map((item, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-full bg-brand-surface border border-brand-border text-[10px] text-brand-text"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 5 Ethics Pillars Bento Badges Strip with Stagger */}
        <div className="mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-xl mx-auto mb-6"
          >
            <h3 className="font-heading font-semibold text-lg sm:text-xl text-brand-text">
              The 5 AI Ethics Pillars
            </h3>
            <p className="text-xs text-brand-muted mt-1 font-mono">
              Click any pillar to read how our prototype honors AI ethics
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.08 },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4"
          >
            {PROJECT_DATA.ethicsPillars.map((pillar, idx) => (
              <motion.button
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
                }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setSelectedEthic(pillar)}
                className="bento-card p-5 border border-brand-border hover:border-brand-primary/50 text-left transition-all flex flex-col justify-between group cursor-pointer shadow-mibi-sm"
              >
                <div>
                  <div className="p-2 rounded-xl bg-brand-surface border border-brand-border w-fit mb-3 group-hover:scale-105 transition-transform">
                    {ethicIcons[pillar.title] || <ShieldCheck className="w-4 h-4" />}
                  </div>
                  <h4 className="font-heading font-semibold text-sm text-brand-text mb-1.5">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed font-sans">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-brand-border/60 flex items-center justify-between text-[11px] font-mono text-brand-primary">
                  <span>Learn more</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Structured Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
        >
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.aiToolUsed.key}
            label={PROJECT_DATA.placeholders.aiToolUsed.label}
            docRef={PROJECT_DATA.placeholders.aiToolUsed.docRef}
            hint={PROJECT_DATA.placeholders.aiToolUsed.hint}
            defaultText={PROJECT_DATA.placeholders.aiToolUsed.defaultText}
          />
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.modelOutputsActions.key}
            label={PROJECT_DATA.placeholders.modelOutputsActions.label}
            docRef={PROJECT_DATA.placeholders.modelOutputsActions.docRef}
            hint={PROJECT_DATA.placeholders.modelOutputsActions.hint}
            defaultText={PROJECT_DATA.placeholders.modelOutputsActions.defaultText}
          />
        </motion.div>
      </div>

      {/* Ethics Explanation Modal */}
      {selectedEthic && (
        <Modal
          isOpen={!!selectedEthic}
          onClose={() => setSelectedEthic(null)}
          title={`Ethical Pillar: ${selectedEthic.title}`}
        >
          <div className="space-y-4">
            <p className="text-sm text-brand-text leading-relaxed font-sans">
              {selectedEthic.summary}
            </p>
            <div className="p-4 rounded-xl bg-brand-surface-2 border border-brand-border text-xs text-brand-muted space-y-2">
              <strong className="text-brand-primary block font-mono">
                Project Implementation Standard:
              </strong>
              <p>
                In compliance with CBSE AI curriculum and responsible AI design frameworks, this project guarantees that all sensory data is transient and confined to the visitor's local computing device.
              </p>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedEthic(null)}
                className="px-5 py-2.5 rounded-xl btn-primary text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
