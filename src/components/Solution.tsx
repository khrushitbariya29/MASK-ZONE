import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  Clock,
  DollarSign,
  CheckCircle,
  Smile,
  Zap,
  Users,
  Check,
  ChevronDown,
  Layers,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { PlaceholderBlock } from './PlaceholderBlock';

export const Solution: React.FC = () => {
  const [selectedIdeaId, setSelectedIdeaId] = useState<number>(1);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  // Icon map for the 7 advantages
  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-brand-primary" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-brand-primary" />;
      case 'DollarSign':
        return <DollarSign className="w-5 h-5 text-brand-primary" />;
      case 'CheckCircle':
        return <CheckCircle className="w-5 h-5 text-brand-primary" />;
      case 'Smile':
        return <Smile className="w-5 h-5 text-brand-primary" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-brand-primary" />;
      case 'Users':
        return <Users className="w-5 h-5 text-brand-primary" />;
      default:
        return <CheckCircle className="w-5 h-5 text-brand-primary" />;
    }
  };

  return (
    <section id="solution" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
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
            <Lightbulb className="w-3.5 h-3.5" />
            <span>04 · BRAINSTORMING & SELECTION</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            From 5 ideas to the chosen solution.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            The team evaluated five potential technical interventions before selecting an autonomous software-based Mask Detection Model.
          </p>
        </motion.div>

        {/* 5 AI Ideas Brainstormed (Animated Selection Strip with Motion Stagger) */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-muted">
              5 Candidate AI Concepts Brainstormed
            </span>
            <span className="text-xs font-mono text-brand-primary font-medium">
              Click an idea to view rationale
            </span>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.08, delayChildren: 0.05 },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4"
          >
            {PROJECT_DATA.brainstormedIdeas.map((idea) => {
              const isSelected = selectedIdeaId === idea.id;
              const isChosenInDoc = idea.selected;

              return (
                <motion.button
                  key={idea.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                  }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setSelectedIdeaId(idea.id)}
                  className={`text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 relative cursor-pointer bento-card ${
                    isSelected
                      ? 'border-brand-primary bg-brand-surface shadow-mibi-md ring-1 ring-brand-primary/50 z-10'
                      : isChosenInDoc
                      ? 'border-brand-primary/40 bg-brand-surface/80'
                      : 'border-brand-border bg-brand-surface/40 opacity-75 hover:opacity-100 hover:border-brand-border/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-mono text-xs font-bold text-brand-muted">Idea 0{idea.id}</span>
                    {isChosenInDoc && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-brand-primary text-white shadow-apple-sm">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                        CHOSEN
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading font-semibold text-sm text-brand-text mb-1.5 leading-snug">
                    {idea.title}
                  </h3>

                  <p className="text-xs text-brand-muted leading-relaxed font-sans">
                    {idea.rationale}
                  </p>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Interactive "Why not the others?" Accordion */}
          <div className="mt-5">
            <div className="border border-brand-border rounded-2xl overflow-hidden bento-card bg-brand-surface">
              <button
                type="button"
                onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm font-semibold font-heading text-brand-text hover:bg-brand-surface-2/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-brand-primary/10 text-brand-primary">
                    <Layers className="w-4 h-4" />
                  </div>
                  <span>Why not the other 4 ideas? (Decision Matrix)</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-brand-muted transition-transform duration-200 ${
                    isAccordionOpen ? 'rotate-180 text-brand-primary' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {isAccordionOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 border-t border-brand-border/60 bg-brand-surface-2/20 space-y-4">
                      <p className="text-xs text-brand-muted leading-relaxed font-sans">
                        While thermal sensors, occupancy counting, and custom entry hardware have merit, they require specialized physical hardware procurement or miss face mask verification entirely. The software computer vision model delivers direct compliance without proprietary sensors.
                      </p>
                      <PlaceholderBlock
                        placeholderKey={PROJECT_DATA.placeholders.priorityGridScores.key}
                        label={PROJECT_DATA.placeholders.priorityGridScores.label}
                        docRef={PROJECT_DATA.placeholders.priorityGridScores.docRef}
                        hint={PROJECT_DATA.placeholders.priorityGridScores.hint}
                        defaultText={PROJECT_DATA.placeholders.priorityGridScores.defaultText}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 7 Advantages of the Chosen Solution */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-brand-primary/10 text-brand-primary mb-2 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CORE ARCHITECTURAL BENEFITS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-text tracking-tight">
              7 Key Advantages of the Mask Detection Model
            </h3>
            <p className="mt-2 text-xs font-mono text-brand-muted">
              Documented benefits verified in the capstone logbook
            </p>
          </motion.div>

          {/* 7 Advantage Cards: Balanced 4 + 3 Bento Grid Layout with Cascading Stagger */}
          <div className="space-y-4 sm:space-y-5">
            {/* Row 1: 4 Cards */}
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
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            >
              {PROJECT_DATA.benefits.slice(0, 4).map((benefit) => (
                <motion.div
                  key={benefit.id}
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                  }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bento-card p-5 sm:p-6 border-brand-border/80 hover:border-brand-primary/50 transition-all flex flex-col justify-between shadow-mibi-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="p-2.5 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 text-brand-primary group-hover:scale-110 transition-transform">
                        {getBenefitIcon(benefit.icon)}
                      </div>
                      <span className="font-mono text-xs font-bold text-brand-muted px-2 py-0.5 rounded bg-brand-surface border border-brand-border/50">
                        0{benefit.id}
                      </span>
                    </div>

                    <h4 className="font-heading font-bold text-base text-brand-text mb-2">
                      {benefit.title}
                    </h4>

                    <p className="text-xs text-brand-muted leading-relaxed font-sans">
                      {benefit.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Row 2: 3 Cards Centered */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08, delayChildren: 0.1 },
                },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto"
            >
              {PROJECT_DATA.benefits.slice(4, 7).map((benefit) => (
                <motion.div
                  key={benefit.id}
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                  }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bento-card p-5 sm:p-6 border-brand-border/80 hover:border-brand-primary/50 transition-all flex flex-col justify-between shadow-mibi-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="p-2.5 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 text-brand-primary">
                        {getBenefitIcon(benefit.icon)}
                      </div>
                      <span className="font-mono text-xs font-bold text-brand-muted px-2 py-0.5 rounded bg-brand-surface border border-brand-border/50">
                        0{benefit.id}
                      </span>
                    </div>

                    <h4 className="font-heading font-bold text-base text-brand-text mb-2">
                      {benefit.title}
                    </h4>

                    <p className="text-xs text-brand-muted leading-relaxed font-sans">
                      {benefit.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Structured Dedicated Section for New User Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 sm:mt-10"
          >
            <PlaceholderBlock
              placeholderKey={PROJECT_DATA.placeholders.newUserSteps.key}
              label={PROJECT_DATA.placeholders.newUserSteps.label}
              docRef={PROJECT_DATA.placeholders.newUserSteps.docRef}
              hint={PROJECT_DATA.placeholders.newUserSteps.hint}
              defaultText={PROJECT_DATA.placeholders.newUserSteps.defaultText}
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
};
