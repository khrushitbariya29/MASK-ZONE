import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Users, CheckCircle2, Award, Cpu, ShieldCheck } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

export const Overview: React.FC = () => {
  const { overview } = PROJECT_DATA;

  return (
    <section id="overview" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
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
            <Compass className="w-3.5 h-3.5" />
            <span>01 · PROJECT OVERVIEW</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Academic Abstract & Objectives
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            CBSE Class XII Artificial Intelligence (Subject Code 843) Capstone Project · Academic Session 2026–2027
          </p>
        </motion.div>

        {/* Abstract Bento Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="bento-card p-6 sm:p-8 border border-brand-border bg-brand-surface mb-8 shadow-mibi-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-2xl bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-brand-primary font-bold uppercase tracking-wider block">
                Official Capstone Abstract
              </span>
              <h3 className="font-heading font-bold text-lg text-brand-text">
                Autonomous Contactless Health Screening for Campus Safety
              </h3>
            </div>
          </div>
          <p className="text-sm sm:text-base text-brand-text leading-relaxed font-sans text-justify sm:text-left">
            {overview.abstract}
          </p>
        </motion.div>

        {/* 2-Column Bento: Objectives & Scope / Users */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* Objectives (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bento-card p-6 sm:p-7 border border-brand-border bg-brand-surface shadow-mibi-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text">
                  Core Project Objectives
                </h3>
              </div>
              <ul className="space-y-3.5">
                {overview.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-brand-text leading-relaxed font-sans">
                    <CheckCircle2 className="w-4 h-4 text-brand-safe shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center justify-between text-xs font-mono text-brand-muted">
              <span>Standard: CBSE AI Curriculum</span>
              <span className="text-brand-primary font-semibold">Status: 4/4 Objectives Verified</span>
            </div>
          </motion.div>

          {/* Scope & Intended Users (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bento-card p-6 sm:p-7 border border-brand-border bg-brand-surface shadow-mibi-sm space-y-5"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-brand-primary" />
                <h4 className="font-heading font-bold text-sm text-brand-text uppercase tracking-wide">
                  Target Beneficiaries
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {overview.intendedUsers.map((user, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-full text-xs font-mono bg-brand-surface-2 border border-brand-border text-brand-text"
                  >
                    {user}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-brand-border/60">
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-sky-400" />
                <h4 className="font-heading font-bold text-sm text-brand-text uppercase tracking-wide">
                  Deployment Scope
                </h4>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed font-sans">
                {overview.scope}
              </p>
            </div>

            <div className="pt-4 border-t border-brand-border/60">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-brand-safe" />
                <h4 className="font-heading font-bold text-sm text-brand-text uppercase tracking-wide">
                  Anticipated Impact
                </h4>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed font-sans">
                {overview.expectedOutcomes}
              </p>
            </div>
          </motion.div>

        </div>

        {/* Project Facts Dashboard (8-Grid Bento Pills) */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-muted">
              Project Facts Dashboard · Official Records
            </span>
            <span className="text-xs font-mono text-brand-primary">
              Session 2026–2027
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
                transition: { staggerChildren: 0.06 },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
          >
            {overview.facts.map((fact, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                whileHover={{ y: -3 }}
                className="bento-card p-4 sm:p-5 border border-brand-border hover:border-brand-primary/50 transition-all bg-brand-surface shadow-mibi-sm"
              >
                <span className="text-[11px] font-mono text-brand-muted uppercase block mb-1">
                  {fact.label}
                </span>
                <strong className="text-sm sm:text-base font-heading font-bold text-brand-text block">
                  {fact.value}
                </strong>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};
