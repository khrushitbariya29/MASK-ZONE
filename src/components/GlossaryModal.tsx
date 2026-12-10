import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { Modal } from './Modal';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { glossary } = PROJECT_DATA;

  const filteredTerms = glossary.filter(
    (item) =>
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Project AI Glossary"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-brand-primary/10 text-brand-primary border border-brand-primary/20 shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <p className="text-xs sm:text-sm text-brand-muted font-sans">
            Core computer vision & machine learning concepts for CBSE Class XII evaluators
          </p>
        </div>

        {/* Search Input Filter */}
        <div className="relative">
          <label htmlFor="glossary-search" className="sr-only">
            Search AI glossary terms
          </label>
          <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="glossary-search"
            type="text"
            placeholder="Search technical terms (e.g., CNN, Occlusion, Precision)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-[44px] pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-[var(--surface-solid)] border border-[var(--border)] text-brand-text placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-[var(--accent)] font-sans"
          />
        </div>

        {/* Terms List */}
        <div className="space-y-3 max-h-[50dvh] overflow-y-auto pr-1">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-[var(--border)] glass-subtle transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h4 className="font-heading font-semibold text-sm sm:text-base text-brand-text">
                    {item.term}
                  </h4>
                  <span className="font-mono text-[10px] text-brand-primary px-2 py-0.5 rounded-full bg-brand-primary/10 shrink-0">
                    AI · 843
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
                  {item.definition}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-brand-muted text-xs font-mono">
              No terms matched &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <span>CBSE Subject Code 843 Curriculum</span>
          <button
            type="button"
            onClick={onClose}
            className="btn-primary text-xs"
          >
            Close Glossary
          </button>
        </div>
      </div>
    </Modal>
  );
};
