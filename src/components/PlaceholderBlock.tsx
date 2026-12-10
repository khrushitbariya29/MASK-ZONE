import React, { useState } from 'react';
import { Edit3, Check, Copy } from 'lucide-react';

interface PlaceholderBlockProps {
  placeholderKey: string;
  label: string;
  docRef: string;
  hint: string;
  defaultText?: string;
}

export const PlaceholderBlock: React.FC<PlaceholderBlockProps> = ({
  placeholderKey,
  label,
  docRef,
  hint,
  defaultText = '',
}) => {
  const [content, setContent] = useState<string>(() => {
    try {
      const stored = localStorage.getItem(`fmd_placeholder_${placeholderKey}`);
      return stored || defaultText;
    } catch {
      return defaultText;
    }
  });
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSave = () => {
    try {
      localStorage.setItem(`fmd_placeholder_${placeholderKey}`, content);
    } catch {
      // storage unavailable
    }
    setIsEditing(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content || hint);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative border-2 border-dashed border-brand-border hover:border-brand-primary/50 transition-colors rounded-2xl p-5 bg-brand-surface-2/20 backdrop-blur-sm">
      {/* Top Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium ${
            content
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
              : 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
          }`}>
            {content ? '✓ LOGBOOK CHAPTER COMPLETED' : '[BLANK IN DOC]'}
          </span>
          <span className="text-xs font-mono text-brand-muted">Ref: {docRef}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-xs text-brand-muted hover:text-brand-text px-2 py-1 rounded bg-brand-surface border border-brand-border transition-colors cursor-pointer"
            title="Copy content"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-brand-safe" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className="inline-flex items-center gap-1 text-xs font-medium text-brand-primary hover:text-brand-primary-2 px-2.5 py-1 rounded bg-brand-primary/10 border border-brand-primary/30 transition-colors cursor-pointer"
          >
            {isEditing ? <Check className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            <span>{isEditing ? 'Save' : 'Edit Note'}</span>
          </button>
        </div>
      </div>

      <h4 className="text-sm font-semibold font-heading text-brand-text mb-1">
        {label}
      </h4>

      {isEditing ? (
        <div className="mt-2">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={hint}
            rows={5}
            className="w-full text-sm p-3 rounded-xl bg-brand-surface border border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text resize-y leading-relaxed font-sans"
            autoFocus
          />
          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 text-xs text-brand-muted hover:text-brand-text cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-3 py-1 text-xs font-semibold rounded-lg bg-brand-primary text-black cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-2">
          {content ? (
            <div className="text-sm text-brand-text leading-relaxed bg-brand-surface/70 p-3.5 rounded-xl border border-brand-border/80 whitespace-pre-line font-sans">
              {content}
            </div>
          ) : (
            <p className="text-xs text-brand-muted italic leading-relaxed">
              {hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
