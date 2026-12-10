import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Lightbulb,
  Star,
  Copy,
  Check,
  Send,
  MessageSquare,
} from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { PlaceholderBlock } from './PlaceholderBlock';

export const Testing: React.FC = () => {
  const [accuracyRating, setAccuracyRating] = useState<number>(5);
  const [easeRating, setEaseRating] = useState<number>(5);
  const [comments, setComments] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [copiedFeedback, setCopiedFeedback] = useState<boolean>(false);

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleCopyFeedback = () => {
    const text = `Face Mask Detection Feedback:
Accuracy Rating: ${accuracyRating}/5
Ease of Use Rating: ${easeRating}/5
User Notes: ${comments || 'No additional comments provided'}
Evaluated locally on client prototype.`;
    navigator.clipboard.writeText(text);
    setCopiedFeedback(true);
    setTimeout(() => setCopiedFeedback(false), 2500);
  };

  return (
    <section id="testing" className="py-14 md:py-20 border-t border-brand-border/60 relative">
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
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>11 · TESTING & STAKEHOLDER FEEDBACK</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Validating the model with users.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            The team conducted prototype validation sessions, organizing feedback across a 4-quadrant grid to guide iterative improvements.
          </p>
        </motion.div>

        {/* The 4-Cell Feedback Grid (Bento Style with Cascading Stagger) */}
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
          className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10"
        >
          {/* Cell 1: What Works */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
            }}
            whileHover={{ y: -5, scale: 1.015 }}
            className="bento-card p-6 border-brand-safe/30 bg-gradient-to-br from-brand-surface to-brand-safe/5 shadow-mibi-sm"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-brand-safe/10 text-brand-safe border border-brand-safe/25">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-text">
                What Works
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-brand-text font-medium leading-relaxed pl-2.5 border-l-2 border-brand-safe">
              {PROJECT_DATA.testingFeedback.whatWorks}
            </p>
            <span className="block mt-3 text-xs font-mono text-brand-muted">
              Consistently distinguishes masked vs unmasked faces
            </span>
          </motion.div>

          {/* Cell 2: What Needs to Change */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
            }}
            whileHover={{ y: -5, scale: 1.015 }}
            className="bento-card p-6 border-brand-warn/30 bg-gradient-to-br from-brand-surface to-brand-warn/5 shadow-mibi-sm"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-brand-warn/10 text-brand-warn border border-brand-warn/25">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-text">
                What Needs to Change
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-brand-text font-medium leading-relaxed pl-2.5 border-l-2 border-brand-warn">
              {PROJECT_DATA.testingFeedback.needsChange}
            </p>
            <span className="block mt-3 text-xs font-mono text-brand-muted">
              Needs wiser deployment context and sensitivity tuning
            </span>
          </motion.div>

          {/* Cell 3: Questions */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
            }}
            whileHover={{ y: -5, scale: 1.015 }}
            className="bento-card p-6 border-sky-500/30 bg-gradient-to-br from-brand-surface to-sky-500/5 shadow-mibi-sm"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/25">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-text">
                Questions Raised
              </h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-brand-text">
              {PROJECT_DATA.testingFeedback.questions.map((q, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-sky-400 font-mono font-bold">Q{idx + 1}:</span>
                  <span>"{q}"</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Cell 4: Ideas */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
            }}
            whileHover={{ y: -5, scale: 1.015 }}
            className="bento-card p-6 border-brand-primary/30 bg-gradient-to-br from-brand-surface to-brand-primary/5 shadow-mibi-sm"
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-brand-primary/10 text-brand-primary border border-brand-primary/25">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-text">
                Ideas for Evolution
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-brand-text font-medium leading-relaxed pl-2.5 border-l-2 border-brand-primary">
              "{PROJECT_DATA.testingFeedback.ideas}"
            </p>
            <span className="block mt-3 text-xs font-mono text-brand-muted">
              Direct integration into existing campus security video streams
            </span>
          </motion.div>
        </motion.div>

        {/* Interactive Local Feedback Form (Bento Card with Motion Reveal) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-2xl mx-auto bento-card p-6 sm:p-8 border border-brand-border shadow-mibi-md mb-10"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-2xl bg-brand-primary/10 text-brand-primary">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text">
                Test Evaluation Form
              </h3>
              <p className="text-xs text-brand-muted font-mono">
                Provide local feedback on model responsiveness
              </p>
            </div>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmitFeedback} className="space-y-4">
              {/* Star Rating: Accuracy */}
              <div>
                <span id="rating-accuracy-label" className="block text-xs font-mono text-brand-muted uppercase mb-2">
                  1. How accurate were the model responses?
                </span>
                <div className="flex items-center flex-wrap gap-1" role="radiogroup" aria-labelledby="rating-accuracy-label">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.92 }}
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={accuracyRating === star}
                      onClick={() => setAccuracyRating(star)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-brand-muted hover:text-amber-500 transition-colors cursor-pointer"
                      aria-label={`Rate ${star} out of 5 stars for accuracy`}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= accuracyRating
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-brand-border'
                        }`}
                      />
                    </motion.button>
                  ))}
                  <span className="ml-2 text-xs font-mono font-semibold text-brand-text">
                    {accuracyRating} / 5
                  </span>
                </div>
              </div>

              {/* Star Rating: Ease of Use */}
              <div>
                <span id="rating-ease-label" className="block text-xs font-mono text-brand-muted uppercase mb-2">
                  2. How would you rate the ease of using the model?
                </span>
                <div className="flex items-center flex-wrap gap-1" role="radiogroup" aria-labelledby="rating-ease-label">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.92 }}
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={easeRating === star}
                      onClick={() => setEaseRating(star)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-brand-muted hover:text-amber-500 transition-colors cursor-pointer"
                      aria-label={`Rate ${star} out of 5 stars for ease of use`}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= easeRating
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-brand-border'
                        }`}
                      />
                    </motion.button>
                  ))}
                  <span className="ml-2 text-xs font-mono font-semibold text-brand-text">
                    {easeRating} / 5
                  </span>
                </div>
              </div>

              {/* Suggestions */}
              <div>
                <label htmlFor="testing-feedback-input" className="block text-xs font-mono text-brand-muted uppercase mb-2">
                  3. Observations or Suggestions
                </label>
                <textarea
                  id="testing-feedback-input"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="E.g., fast detection, recognized cloth mask properly..."
                  rows={3}
                  className="w-full text-sm p-3.5 rounded-xl bg-brand-surface border border-brand-border focus:ring-2 focus:ring-brand-primary focus:outline-none text-brand-text leading-relaxed font-sans"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-brand-muted">
                  Note: Evaluated locally; no server transmission.
                </span>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="px-5 py-2.5 rounded-xl btn-primary text-xs font-semibold flex items-center gap-2 shadow-mibi-sm cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Record Locally</span>
                </motion.button>
              </div>
            </form>
          ) : (
            <div className="p-6 rounded-2xl bg-brand-safe/10 border border-brand-safe/30 text-center animate-fadeIn">
              <div className="w-12 h-12 rounded-full bg-brand-safe/20 text-brand-safe flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="font-heading font-bold text-base text-brand-text mb-1">
                Thank you for your feedback!
              </h4>
              <p className="text-xs text-brand-muted max-w-sm mx-auto mb-4">
                Your ratings (Accuracy: {accuracyRating}/5, Ease: {easeRating}/5) were saved locally to your session memory.
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={handleCopyFeedback}
                  className="btn-primary text-xs"
                >
                  {copiedFeedback ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedFeedback ? 'Copied to Clipboard' : 'Copy Feedback'}</span>
                </motion.button>

                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="btn-secondary text-xs"
                >
                  Reset
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Structured Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
        >
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.testUsers.key}
            label={PROJECT_DATA.placeholders.testUsers.label}
            docRef={PROJECT_DATA.placeholders.testUsers.docRef}
            hint={PROJECT_DATA.placeholders.testUsers.hint}
            defaultText={PROJECT_DATA.placeholders.testUsers.defaultText}
          />
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.observationsDuringTesting.key}
            label={PROJECT_DATA.placeholders.observationsDuringTesting.label}
            docRef={PROJECT_DATA.placeholders.observationsDuringTesting.docRef}
            hint={PROJECT_DATA.placeholders.observationsDuringTesting.hint}
            defaultText={PROJECT_DATA.placeholders.observationsDuringTesting.defaultText}
          />
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.refinementsImprovements.key}
            label={PROJECT_DATA.placeholders.refinementsImprovements.label}
            docRef={PROJECT_DATA.placeholders.refinementsImprovements.docRef}
            hint={PROJECT_DATA.placeholders.refinementsImprovements.hint}
            defaultText={PROJECT_DATA.placeholders.refinementsImprovements.defaultText}
          />
        </motion.div>

      </div>
    </section>
  );
};
