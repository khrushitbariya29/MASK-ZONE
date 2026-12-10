import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, HeartHandshake, Globe2, Lock, Eye, Minimize2, Scale, ChevronRight, X } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

export const AiEthicsSdg: React.FC = () => {
  const { sdgDetails } = PROJECT_DATA;
  const [selectedPillar, setSelectedPillar] = useState<{ title: string; summary: string; detail: string; icon: React.ReactNode } | null>(null);

  const ethicsPillars = [
    {
      title: 'Student Privacy First',
      short: 'Zero Biometric Retention',
      summary: 'Video frames are processed entirely in ephemeral client RAM via WebGL and destroyed within milliseconds. No face templates or footage are ever uploaded or saved.',
      detail: 'The model adheres strictly to the Digital Personal Data Protection Act (DPDPA) and CBSE Ethical Guidelines. Facial regions are scrutinized purely for occlusion geometry and discarded immediately post-inference.',
      icon: <Lock className="w-5 h-5 text-brand-primary" />
    },
    {
      title: 'Algorithmic Transparency',
      short: 'Explainable AI (XAI)',
      summary: 'Pedestrians receive instant visual telemetry showing the bounding box, airway occlusion ratio, and dual confidence meter openly on screen.',
      detail: 'No opaque black-box decisions. The system provides clear visual and auditory cues explaining why access was cleared or why a reminder chime sounded.',
      icon: <Eye className="w-5 h-5 text-sky-400" />
    },
    {
      title: 'Security by Architecture',
      short: 'Zero Network Attack Surface',
      summary: 'By executing 100% on-device in the browser sandbox, there are no remote servers, API keys, or databases susceptible to interception or leaks.',
      detail: 'The application operates completely offline once loaded. Even if campus internet drops, the health safety barrier continues to run locally at full speed.',
      icon: <ShieldCheck className="w-5 h-5 text-brand-safe" />
    },
    {
      title: 'Data Minimisation',
      short: 'Strict Purpose Limitation',
      summary: 'The neural network isolates only lower-facial airway features. Background environment, clothing, school uniforms, and personal identities are discarded.',
      detail: 'The algorithm does not attempt facial recognition, demographic classification, or emotion detection. Its sole mathematical function is detecting airway textile coverage.',
      icon: <Minimize2 className="w-5 h-5 text-amber-400" />
    },
    {
      title: 'Bias Audit & Fairness',
      short: 'Inclusive Representation',
      summary: 'Trained across 3 diverse lighting scenarios and 3 distinct mask materials (surgical, dark cloth, N95) to prevent discriminatory false rejections.',
      detail: 'The team performed systematic parity checks across diverse student skin tones and facial structures to ensure uniform classification thresholds.',
      icon: <Scale className="w-5 h-5 text-purple-400" />
    }
  ];

  return (
    <section id="ethics-sdg" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-purple-500/10 text-purple-400 border border-purple-500/30 mb-3 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>10 · AI ETHICS & UNITED NATIONS SDGs</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Responsible AI & Sustainable Development
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Developing artificial intelligence requires strict adherence to human dignity, data privacy, and measurable alignment with global sustainability goals.
          </p>
        </motion.div>

        {/* 5 Core AI Ethics Pillars */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-wider block">
                ETHICAL FRAMEWORK
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-text">
                5 Pillars of Responsible Campus AI
              </h3>
            </div>
            <span className="text-xs font-mono text-brand-muted">Click pillar for deep dive</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {ethicsPillars.map((pillar, idx) => (
              <motion.button
                key={idx}
                type="button"
                onClick={() => setSelectedPillar(pillar)}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-left p-5 rounded-2xl border border-brand-border bg-brand-surface hover:border-brand-primary/50 transition-all flex flex-col justify-between shadow-mibi-sm cursor-pointer"
              >
                <div>
                  <div className="p-2.5 rounded-2xl bg-brand-surface-2 border border-brand-border/60 w-fit mb-3">
                    {pillar.icon}
                  </div>
                  <span className="font-mono text-[10px] text-brand-muted uppercase tracking-wider block mb-1">
                    Pillar 0{idx + 1}
                  </span>
                  <h4 className="font-heading font-bold text-sm text-brand-text mb-1 leading-snug">
                    {pillar.title}
                  </h4>
                  <span className="font-mono text-[11px] text-brand-primary block mb-2 font-medium">
                    {pillar.short}
                  </span>
                  <p className="text-xs text-brand-muted leading-relaxed font-sans line-clamp-3">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between text-[11px] font-mono text-brand-primary">
                  <span>Explore Protocol</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* UN Sustainable Development Goals (SDG 3 & SDG 11 Bento) */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Globe2 className="w-5 h-5 text-brand-primary" />
            <div>
              <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-wider block">
                UNITED NATIONS 2030 AGENDA
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-text">
                Direct Sustainable Development Goals (SDG) Alignment
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sdgDetails.map((sdg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`bento-card p-6 sm:p-7 border ${sdg.borderColor} bg-brand-surface shadow-mibi-sm flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono font-bold border"
                      style={{ color: sdg.accent, borderColor: `${sdg.accent}40`, backgroundColor: `${sdg.accent}15` }}
                    >
                      {sdg.sdgNumber} · {sdg.target}
                    </span>
                    <HeartHandshake className="w-5 h-5" style={{ color: sdg.accent }} />
                  </div>

                  <h4 className="font-heading font-bold text-xl text-brand-text mb-2">
                    {sdg.title}
                  </h4>

                  <p className="text-xs sm:text-sm font-semibold text-brand-text/90 mb-3 font-sans">
                    {sdg.headline}
                  </p>

                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
                    {sdg.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center justify-between text-xs font-mono text-brand-muted">
                  <span>UN Global Impact Track</span>
                  <span className="font-semibold" style={{ color: sdg.accent }}>Verified Compliance</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Modal for Deeper Pillar Inspection */}
        <AnimatePresence>
          {selectedPillar && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bento-card p-6 sm:p-7 border border-brand-primary/50 bg-brand-surface max-w-lg w-full shadow-2xl relative"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPillar(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg bg-brand-surface-2 text-brand-muted hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-brand-primary/10 border border-brand-primary/20">
                    {selectedPillar.icon}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-brand-primary font-bold uppercase tracking-wider block">
                      ETHICS GOVERNANCE PROTOCOL
                    </span>
                    <h3 className="font-heading font-bold text-lg text-brand-text">
                      {selectedPillar.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
                  <p className="text-brand-text font-medium">{selectedPillar.summary}</p>
                  <p>{selectedPillar.detail}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between">
                  <span className="font-mono text-xs text-brand-safe">Status: Strictly Enforced</span>
                  <button
                    type="button"
                    onClick={() => setSelectedPillar(null)}
                    className="px-4 py-1.5 rounded-xl bg-brand-primary text-black font-heading font-bold text-xs"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
