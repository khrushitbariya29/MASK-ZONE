import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { PlaceholderBlock } from './PlaceholderBlock';

export const Problem: React.FC = () => {
  const quotes = [
    {
      type: "WHAT USERS SAY",
      text: PROJECT_DATA.empathy.say,
      source: "Stakeholder Empathy Interview"
    },
    {
      type: "WHAT USERS THINK",
      text: PROJECT_DATA.empathy.think,
      source: "Campus Safety Apprehensions"
    },
    {
      type: "WHAT USERS DO",
      text: PROJECT_DATA.empathy.do,
      source: "Operational Observation"
    }
  ];

  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance quotes every 6 seconds unless paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, quotes.length]);

  const prevQuote = () => {
    setCurrentQuoteIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  const nextQuote = () => {
    setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  return (
    <section id="problem" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Scroll Stagger */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-500 border border-amber-500/30 mb-3 shadow-sm">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>01 · THE PROBLEM STATEMENT</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            A campus that wants to stay safe.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Galaxy English Medium School needed a reliable, non-intrusive way to ensure health safety at entrance checkpoints without exhausting personnel or causing pedestrian bottlenecks.
          </p>
        </motion.div>

        {/* Large Empathy Pull-Quote Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-4xl mx-auto bento-card p-6 sm:p-8 mb-10 shadow-mibi-md"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          aria-roledescription="carousel"
          aria-label="Empathy Quotes"
        >
          <Quote className="w-9 h-9 text-brand-primary/20 mb-3" />

          <div className="min-h-[105px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuoteIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-primary mb-2 block">
                  {quotes[currentQuoteIndex].type}
                </span>
                <blockquote className="text-lg sm:text-xl font-heading font-medium text-brand-text leading-snug italic">
                  "{quotes[currentQuoteIndex].text}"
                </blockquote>
                <p className="mt-3 text-xs font-mono text-brand-muted">
                  — {quotes[currentQuoteIndex].source}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-5 pt-4 border-t border-brand-border/60">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {quotes.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentQuoteIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentQuoteIndex === idx ? 'w-8 bg-brand-primary' : 'w-2 bg-brand-border hover:bg-brand-muted'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={prevQuote}
                className="p-2 rounded-xl border border-brand-border bg-brand-surface hover:bg-brand-surface-2 text-brand-text transition-colors cursor-pointer"
                aria-label="Previous quote"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={nextQuote}
                className="p-2 rounded-xl border border-brand-border bg-brand-surface hover:bg-brand-surface-2 text-brand-text transition-colors cursor-pointer"
                aria-label="Next quote"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Two-Column Comparison: Today vs With AI (Bento Cards with Directional Slide-in) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {/* Today (Slide in from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bento-card p-6 sm:p-7 border-brand-danger/30 bg-gradient-to-br from-brand-surface to-brand-danger/5 shadow-mibi-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-2xl bg-brand-danger/10 text-brand-danger border border-brand-danger/25">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text">Today (Manual Checks)</h3>
                <span className="text-xs text-brand-muted font-mono">Current gate protocol</span>
              </div>
            </div>
            <ul className="space-y-3">
              {PROJECT_DATA.comparison.today.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-danger mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* With AI (Slide in from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bento-card p-6 sm:p-7 border-brand-safe/30 bg-gradient-to-br from-brand-surface to-brand-safe/5 shadow-mibi-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-2xl bg-brand-safe/10 text-brand-safe border border-brand-safe/25">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text">With AI (Automated Vision)</h3>
                <span className="text-xs text-brand-primary font-mono">Continuous 24/7 protection</span>
              </div>
            </div>
            <ul className="space-y-3">
              {PROJECT_DATA.comparison.withAi.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-text leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-safe mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Section 1 & 2 Required Logbook Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
        >
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.problemStatement.key}
            label="Problem Statement Sentence"
            docRef={PROJECT_DATA.placeholders.problemStatement.docRef}
            hint={PROJECT_DATA.placeholders.problemStatement.hint}
            defaultText={PROJECT_DATA.placeholders.problemStatement.defaultText}
          />
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.localIssues.key}
            label={PROJECT_DATA.placeholders.localIssues.label}
            docRef={PROJECT_DATA.placeholders.localIssues.docRef}
            hint={PROJECT_DATA.placeholders.localIssues.hint}
            defaultText={PROJECT_DATA.placeholders.localIssues.defaultText}
          />
        </motion.div>

      </div>
    </section>
  );
};
