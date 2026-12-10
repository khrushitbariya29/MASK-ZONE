import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Brain, Footprints, HeartHandshake, Compass } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { PlaceholderBlock } from './PlaceholderBlock';

export const Empathy: React.FC = () => {
  const [activeQuadrant, setActiveQuadrant] = useState<number | null>(null);

  const quadrants = [
    {
      id: 1,
      title: "WHAT USERS SAY",
      icon: MessageSquare,
      color: "text-sky-400",
      borderColor: "border-sky-500/30",
      bgColor: "from-sky-500/10 to-transparent",
      content: PROJECT_DATA.empathy.say,
      description: "Direct verbal inquiries recorded from faculty and campus administrators seeking technological solutions."
    },
    {
      id: 2,
      title: "WHAT USERS THINK",
      icon: Brain,
      color: "text-purple-400",
      borderColor: "border-purple-500/30",
      bgColor: "from-purple-500/10 to-transparent",
      content: PROJECT_DATA.empathy.think,
      description: "Underlying internal preoccupations regarding contagion risk, student vigilance, and compliance."
    },
    {
      id: 3,
      title: "WHAT USERS DO",
      icon: Footprints,
      color: "text-amber-400",
      borderColor: "border-amber-500/30",
      bgColor: "from-amber-500/10 to-transparent",
      content: PROJECT_DATA.empathy.do,
      description: "Practical actions currently executed: hiring excessive manual personnel while researching alternatives."
    },
    {
      id: 4,
      title: "WHAT USERS FEEL",
      icon: HeartHandshake,
      color: "text-rose-400",
      borderColor: "border-rose-500/30",
      bgColor: "from-rose-500/10 to-transparent",
      feelings: PROJECT_DATA.empathy.feel,
      description: "Emotional states expressed during stakeholder empathy interviews."
    }
  ];

  return (
    <section id="users" className="py-14 md:py-20 border-t border-brand-border/60 relative">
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
            <Compass className="w-3.5 h-3.5" />
            <span>03 · USER EMPATHY & STAKEHOLDER MAPPING</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Understanding the campus community.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Before jumping into computer vision architecture, our team mapped the psychological and operational challenges experienced by school stakeholders.
          </p>
        </motion.div>

        {/* 2x2 Bento Empathy Map Grid (Staggered Children Entrance) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.05 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10"
        >
          {quadrants.map((quad) => {
            const Icon = quad.icon;
            const isHovered = activeQuadrant === quad.id;

            return (
              <motion.div
                key={quad.id}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.98 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                whileHover={{ y: -5, scale: 1.015 }}
                onMouseEnter={() => setActiveQuadrant(quad.id)}
                onMouseLeave={() => setActiveQuadrant(null)}
                tabIndex={0}
                onFocus={() => setActiveQuadrant(quad.id)}
                onBlur={() => setActiveQuadrant(null)}
                className={`bento-card p-6 sm:p-7 border ${quad.borderColor} bg-gradient-to-br ${quad.bgColor} transition-all duration-300 relative overflow-hidden focus-visible:ring-2 focus-visible:ring-brand-primary cursor-default ${
                  isHovered ? 'shadow-apple-md' : 'shadow-apple-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2.5 rounded-2xl bg-brand-surface border border-brand-border ${quad.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-wider text-brand-text uppercase">
                      {quad.title}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-brand-muted px-2 py-0.5 rounded-md bg-brand-surface border border-brand-border/60">
                    Quadrant 0{quad.id}
                  </span>
                </div>

                {quad.content ? (
                  <blockquote className="text-sm sm:text-base font-heading text-brand-text font-medium leading-relaxed my-3 italic">
                    "{quad.content}"
                  </blockquote>
                ) : null}

                {/* Feelings Chips */}
                {quad.feelings ? (
                  <div className="my-3 flex flex-wrap gap-2">
                    {quad.feelings.map((feeling, idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{ scale: 1.05, y: -1 }}
                        className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-brand-surface border border-rose-500/30 text-rose-600 dark:text-rose-300 shadow-sm transition-colors cursor-default"
                      >
                        {feeling}
                      </motion.span>
                    ))}
                  </div>
                ) : null}

                <p className="mt-4 pt-3.5 border-t border-brand-border/60 text-xs text-brand-muted font-sans leading-relaxed">
                  {quad.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Structured Placeholders from Logbook */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.userInterviews.key}
            label={PROJECT_DATA.placeholders.userInterviews.label}
            docRef={PROJECT_DATA.placeholders.userInterviews.docRef}
            hint={PROJECT_DATA.placeholders.userInterviews.hint}
            defaultText={PROJECT_DATA.placeholders.userInterviews.defaultText}
          />
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.observedBehaviour.key}
            label={PROJECT_DATA.placeholders.observedBehaviour.label}
            docRef={PROJECT_DATA.placeholders.observedBehaviour.docRef}
            hint={PROJECT_DATA.placeholders.observedBehaviour.hint}
            defaultText={PROJECT_DATA.placeholders.observedBehaviour.defaultText}
          />
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.currentStepsDifficulties.key}
            label={PROJECT_DATA.placeholders.currentStepsDifficulties.label}
            docRef={PROJECT_DATA.placeholders.currentStepsDifficulties.docRef}
            hint={PROJECT_DATA.placeholders.currentStepsDifficulties.hint}
            defaultText={PROJECT_DATA.placeholders.currentStepsDifficulties.defaultText}
          />
        </motion.div>

      </div>
    </section>
  );
};
