import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, X } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { glossary } = PROJECT_DATA;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const filteredTerms = glossary.filter(
    (item) =>
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          {/* Backdrop click */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl border border-brand-border bg-brand-surface shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-brand-border flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-brand-text">
                    Project AI Glossary
                  </h3>
                  <p className="text-xs text-brand-muted font-sans">
                    Core computer vision & machine learning concepts for evaluators
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-brand-surface-2 text-brand-muted hover:text-white transition-colors cursor-pointer"
                aria-label="Close glossary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search Input Filter */}
            <div className="p-4 sm:px-6 border-b border-brand-border/60 bg-brand-surface-2/30 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search technical terms (e.g., CNN, Occlusion, Precision)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-brand-surface border border-brand-border text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-primary font-sans"
                />
              </div>
            </div>

            {/* Scrollable Terms List */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {filteredTerms.length > 0 ? (
                filteredTerms.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border border-brand-border bg-brand-surface-2/30 hover:border-brand-primary/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="font-heading font-bold text-sm sm:text-base text-brand-text">
                        {item.term}
                      </h4>
                      <span className="font-mono text-[10px] text-brand-primary px-2 py-0.5 rounded bg-brand-primary/10">
                        AI · 843
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
                      {item.definition}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-brand-muted text-xs font-mono">
                  No terms matched &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-brand-border/60 bg-brand-surface-2/40 flex items-center justify-between text-xs font-mono text-brand-muted shrink-0">
              <span>CBSE Subject Code 843 Curriculum</span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-xl bg-brand-primary text-black font-heading font-bold text-xs hover:brightness-110 cursor-pointer"
              >
                Close Glossary
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
