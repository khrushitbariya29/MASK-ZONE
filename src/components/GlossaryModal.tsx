import React, { useState } from 'react';
import { Search } from 'lucide-react';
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
    <Modal isOpen={isOpen} onClose={onClose} title="Project AI Glossary" maxWidth="max-w-2xl">
      <div className="space-y-4">
        <div className="relative">
          <label htmlFor="glossary-search" className="sr-only">
            Search technical terms
          </label>
          <Search
            className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="glossary-search"
            type="text"
            placeholder="Search technical terms (e.g., CNN, ROI, Telemetry)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm rounded-xl bg-brand-surface-2/60 border border-brand-border text-brand-text placeholder:text-brand-muted"
          />
        </div>

        <div className="space-y-3">
          {filteredTerms.length > 0 ? (
            filteredTerms.map((item) => (
              <div
                key={item.term}
                className="p-4 rounded-xl border border-brand-border bg-brand-surface-2/30"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-bold text-sm sm:text-base text-brand-text">
                    {item.term}
                  </h4>
                  <span className="font-mono text-[10px] text-brand-primary px-2 py-0.5 rounded bg-brand-primary/10">
                    AI · 843
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))
          ) : (
            <p className="text-center py-8 text-brand-muted text-xs font-mono">
              No terms matched &ldquo;{searchQuery}&rdquo;.
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-brand-border flex items-center justify-between text-xs font-mono text-brand-muted">
          <span>CBSE Subject Code 843</span>
          <button type="button" onClick={onClose} className="btn-primary">
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};
