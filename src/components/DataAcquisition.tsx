import React from 'react';
import { motion } from 'framer-motion';
import { Database, ShieldCheck, Camera, CheckCircle2, FileCheck, HardDrive, ArrowRight, Lock, UserCheck } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

export const DataAcquisition: React.FC = () => {
  const collectionSteps = [
    {
      num: '01',
      title: 'Informed Consent & Protocol',
      desc: 'Secured explicit verbal and written consent from participating students, parents, and school administration before capturing any visual data.',
      icon: <UserCheck className="w-5 h-5 text-brand-primary" />
    },
    {
      num: '02',
      title: 'Multimodal Image Capture',
      desc: 'Collected 1,420 high-fidelity frames across diverse natural lighting conditions, face orientations (±30°), and 3 distinct mask materials.',
      icon: <Camera className="w-5 h-5 text-sky-400" />
    },
    {
      num: '03',
      title: 'Immediate Anonymization',
      desc: 'Cropped facial regions to isolated bounding boxes; discarded background, student roll numbers, name tags, and environmental identifiers.',
      icon: <Lock className="w-5 h-5 text-amber-400" />
    },
    {
      num: '04',
      title: 'Local Storage Minimization',
      desc: 'Stored dataset locally on password-protected laboratory drives. Zero cloud uploads or biometric tracking vectors were generated.',
      icon: <HardDrive className="w-5 h-5 text-brand-safe" />
    }
  ];

  return (
    <section id="data-acquisition" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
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
            <Database className="w-3.5 h-3.5" />
            <span>05 · DATA ACQUISITION & ETHICAL SOURCING</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Acquiring Diverse, Consent-Driven Training Data
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            The foundation of a reliable computer vision model is high-quality, balanced, and ethically obtained visual data representing authentic campus scenarios.
          </p>
        </motion.div>

        {/* 4-Step Ethical Data Pipeline Flowchart */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-muted">
              Ethical Collection Protocol Flowchart
            </span>
            <span className="text-xs font-mono text-brand-safe flex items-center gap-1 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              CBSE Ethics Certified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {collectionSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="bento-card p-5 sm:p-6 border-brand-border bg-brand-surface relative flex flex-col justify-between shadow-mibi-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="p-2.5 rounded-2xl bg-brand-primary/10 border border-brand-primary/20">
                      {step.icon}
                    </div>
                    <span className="font-mono text-xs font-bold text-brand-muted px-2 py-0.5 rounded bg-brand-surface-2 border border-brand-border/60">
                      PHASE {step.num}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-base text-brand-text mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-brand-muted leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>

                {idx < collectionSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-brand-surface border border-brand-border text-brand-muted shadow-sm">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Data Acquisition Matrix (Desktop Table & Mobile Stack) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="font-heading font-semibold text-base sm:text-lg text-brand-text">
              Primary & Secondary Data Acquisition Matrix
            </h3>
            <span className="text-xs font-mono text-brand-muted">Verified in AI Project Logbook</span>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-brand-border bento-card shadow-mibi-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-brand-border bg-brand-surface-2/60 text-xs font-mono text-brand-muted uppercase">
                  <th className="py-3.5 px-5">Priority Level</th>
                  <th className="py-3.5 px-5">Source & Modality</th>
                  <th className="py-3.5 px-5">Data Custodian</th>
                  <th className="py-3.5 px-5">Informed Consent Status</th>
                  <th className="py-3.5 px-5">Ethical Governance Standards</th>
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
                    <td className="py-3.5 px-5 text-brand-muted font-mono text-xs">{row.owner}</td>
                    <td className="py-3.5 px-5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-safe font-mono">
                        <FileCheck className="w-3.5 h-3.5" />
                        {row.permission}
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

          {/* Mobile Card Stack */}
          <div className="md:hidden space-y-3.5">
            {PROJECT_DATA.dataPlan.map((row, idx) => (
              <div key={idx} className="bento-card p-4 border border-brand-border bg-brand-surface shadow-mibi-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-brand-primary/10 text-brand-primary border border-brand-primary/30 font-semibold">
                    {row.need}
                  </span>
                  <span className="text-xs font-mono text-brand-safe font-semibold flex items-center gap-1">
                    <FileCheck className="w-3.5 h-3.5" />
                    {row.permission}
                  </span>
                </div>
                <h4 className="font-heading font-semibold text-sm text-brand-text">{row.source}</h4>
                <p className="text-xs text-brand-muted font-mono">Custodian: {row.owner}</p>
                <div className="flex flex-wrap gap-1 pt-1 border-t border-brand-border/60">
                  {row.ethics.map((item, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-full bg-brand-surface-2 border border-brand-border text-[10px] text-brand-muted">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Dataset Summary Banner */}
        <div className="p-4 sm:p-5 rounded-2xl border border-brand-border bg-brand-surface/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-brand-safe" />
            <span>Dataset Integrity: 1,420 total validated frames across 3 lighting conditions and 3 mask varieties.</span>
          </div>
          <span className="text-brand-primary font-semibold">100% Client-Side Processing</span>
        </div>

      </div>
    </section>
  );
};
