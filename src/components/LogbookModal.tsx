import React, { useEffect, useRef } from 'react';
import { Printer, X, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

interface LogbookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogbookModal: React.FC<LogbookModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    setTimeout(() => modalRef.current?.focus(), 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      prevFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 print:p-0 print:bg-white print:static"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logbook-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative w-full max-w-4xl glass-strong rounded-[28px] overflow-hidden outline-none print:border-none print:shadow-none print:max-w-none print:w-full print:bg-white print:text-black"
      >
        {/* Action Header (Hidden in Print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6 border-b border-[var(--border)] print:hidden">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-brand-primary/10 border border-brand-primary/30 text-brand-primary">
              <Award className="w-5 h-5" />
            </span>
            <div>
              <h3 id="logbook-modal-title" className="font-heading font-bold text-base sm:text-lg text-brand-text">
                Official AI Capstone Project Logbook
              </h3>
              <p className="text-xs font-mono text-brand-muted">
                Class XII A · Galaxy English Medium School, Fudam, Diu · CBSE 2026-2027
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="btn-primary text-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-icon"
              aria-label="Close logbook"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-10 space-y-8 max-h-[82dvh] overflow-y-auto print:max-h-none print:overflow-visible text-sm text-brand-text print:text-black">
          {/* Cover Page Header */}
          <div className="text-center pb-8 border-b-2 border-brand-primary/40 space-y-3">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-brand-primary/15 text-brand-primary border border-brand-primary/40 mb-2">
              {PROJECT_DATA.coverBadge}
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold tracking-tight">
              {PROJECT_DATA.title}
            </h2>
            <p className="text-base text-brand-muted font-serif italic max-w-xl mx-auto print:text-gray-700">
              "{PROJECT_DATA.heroSubtitle}"
            </p>
            <div className="pt-3 font-mono text-xs text-brand-muted space-y-1 print:text-gray-600">
              <p className="font-bold text-brand-text print:text-black">{PROJECT_DATA.school}</p>
              <p>{PROJECT_DATA.classGrade} · Session {PROJECT_DATA.academicYear} · Affiliated to {PROJECT_DATA.board}</p>
              <p>Platform: {PROJECT_DATA.platform}</p>
            </div>
          </div>

          {/* Mentors & Institutional Leadership */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-brand-surface-2/40 border border-brand-border print:bg-gray-50 print:border-gray-300">
            <div>
              <span className="text-[11px] font-mono text-brand-muted uppercase block">Artificial Intelligence (AI) Teacher &amp; Supervisor</span>
              <strong className="text-base text-brand-text print:text-black">{PROJECT_DATA.teacher.name}</strong>
              <p className="text-xs text-brand-muted print:text-gray-600">{PROJECT_DATA.teacher.department}</p>
            </div>
            <div>
              <span className="text-[11px] font-mono text-brand-muted uppercase block">Institutional Head</span>
              <strong className="text-base text-brand-text print:text-black">{PROJECT_DATA.principal.name}</strong>
              <p className="text-xs text-brand-muted print:text-gray-600">Principal, Galaxy English Medium School</p>
            </div>
          </div>

          {/* Team Members Roster */}
          <div className="space-y-4">
            <h2 className="font-heading font-bold text-lg text-brand-primary flex items-center gap-2 print:text-teal-700">
              <span>01. Capstone Team & Role Allocations</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {PROJECT_DATA.team.map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border/60 text-center print:border-gray-300 print:bg-white">
                  <div className="w-12 h-12 rounded-xl mx-auto mb-2 overflow-hidden border border-brand-border">
                    {m.image ? (
                      <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-brand-primary/20 flex items-center justify-center font-bold text-xs">{m.initials}</div>
                    )}
                  </div>
                  <strong className="block text-xs font-heading font-bold text-brand-text print:text-black">{m.name}</strong>
                  <span className="text-[10px] font-mono text-brand-primary block print:text-teal-700">{m.roles.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Problem & Local Scoping */}
          <div className="space-y-3">
            <h2 className="font-heading font-bold text-lg text-brand-primary print:text-teal-700">
              02. Problem Statement & Local Scoping
            </h2>
            <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border space-y-2 print:bg-gray-50 print:border-gray-300">
              <strong className="text-xs font-mono text-brand-muted uppercase block">Core Problem Statement:</strong>
              <p className="italic font-serif leading-relaxed text-sm">
                "{PROJECT_DATA.placeholders.problemStatement.defaultText}"
              </p>
              <div className="pt-2 text-xs text-brand-muted whitespace-pre-line leading-relaxed print:text-gray-700">
                {PROJECT_DATA.placeholders.localIssues.defaultText}
              </div>
            </div>
          </div>

          {/* Empathy Map Summary */}
          <div className="space-y-3">
            <h2 className="font-heading font-bold text-lg text-brand-primary print:text-teal-700">
              03. Stakeholder Empathy Mapping
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">What Users SAY:</strong>
                <p className="italic text-brand-muted print:text-gray-700">"{PROJECT_DATA.empathy.say}"</p>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">What Users THINK:</strong>
                <p className="italic text-brand-muted print:text-gray-700">"{PROJECT_DATA.empathy.think}"</p>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">What Users DO:</strong>
                <p className="text-brand-muted print:text-gray-700">{PROJECT_DATA.empathy.do}</p>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">What Users FEEL:</strong>
                <div className="flex flex-wrap gap-1 mt-1">
                  {PROJECT_DATA.empathy.feel.map((f, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-brand-surface border border-brand-border text-[10px]">{f}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 7 Key Advantages of Solution */}
          <div className="space-y-3">
            <h2 className="font-heading font-bold text-lg text-brand-primary print:text-teal-700">
              04. 7 Verified Advantages of the Mask Detection Model
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {PROJECT_DATA.benefits.map((b) => (
                <div key={b.id} className="p-2.5 rounded-lg bg-brand-surface-2/30 border border-brand-border flex items-start gap-2 print:border-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-brand-safe shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-brand-text block print:text-black">{b.id}. {b.title}</strong>
                    <span className="text-brand-muted print:text-gray-600">{b.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Data Acquisition Plan */}
          <div className="space-y-3">
            <h2 className="font-heading font-bold text-lg text-brand-primary print:text-teal-700">
              05. Ethical Data Plan Table
            </h2>
            <table className="w-full text-left text-xs border border-brand-border print:border-gray-400">
              <thead className="bg-brand-surface-2 print:bg-gray-100">
                <tr>
                  <th className="p-2 border-b border-brand-border font-mono">Need</th>
                  <th className="p-2 border-b border-brand-border font-mono">Source</th>
                  <th className="p-2 border-b border-brand-border font-mono">Owner</th>
                  <th className="p-2 border-b border-brand-border font-mono">Permission</th>
                  <th className="p-2 border-b border-brand-border font-mono">Ethics Principles</th>
                </tr>
              </thead>
              <tbody>
                {PROJECT_DATA.dataPlan.map((row, i) => (
                  <tr key={i} className="border-b border-brand-border/60">
                    <td className="p-2 font-semibold text-brand-text print:text-black">{row.need}</td>
                    <td className="p-2 text-brand-muted print:text-gray-700">{row.source}</td>
                    <td className="p-2 text-brand-muted print:text-gray-700">{row.owner}</td>
                    <td className="p-2 text-brand-safe font-mono font-bold">Yes</td>
                    <td className="p-2 text-brand-muted text-[11px] print:text-gray-600">{row.ethics.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Testing Feedback Grid */}
          <div className="space-y-3">
            <h2 className="font-heading font-bold text-lg text-brand-primary print:text-teal-700">
              06. Testing Feedback Grid
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-safe block mb-1">What Works:</strong>
                <p className="text-brand-muted print:text-gray-700">{PROJECT_DATA.testingFeedback.whatWorks}</p>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-warn block mb-1">What Needs to Change:</strong>
                <p className="text-brand-muted print:text-gray-700">{PROJECT_DATA.testingFeedback.needsChange}</p>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">Questions Asked:</strong>
                <ul className="list-disc list-inside space-y-0.5 text-brand-muted print:text-gray-700">
                  {PROJECT_DATA.testingFeedback.questions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">Ideas Generated:</strong>
                <p className="text-brand-muted print:text-gray-700">{PROJECT_DATA.testingFeedback.ideas}</p>
              </div>
            </div>
          </div>

          {/* Formal CBSE Certificate */}
          <div className="p-6 rounded-2xl bg-gradient-to-b from-brand-surface to-brand-surface-2 border-2 border-brand-primary/40 text-center space-y-4 print:border-gray-400 print:bg-white">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-primary block print:text-teal-700">
              {PROJECT_DATA.certificate.subtitle}
            </span>
            <h3 className="font-heading font-bold text-xl text-brand-text print:text-black">
              {PROJECT_DATA.certificate.title}
            </h3>
            <p className="text-xs sm:text-sm text-brand-text font-serif italic max-w-xl mx-auto px-4 print:text-gray-800">
              "{PROJECT_DATA.certificate.text}"
            </p>
            <div className="pt-6 border-t border-brand-border grid grid-cols-2 gap-6 text-left text-xs font-mono print:border-gray-300">
              <div>
                <span className="text-brand-muted block print:text-gray-600">Project Supervisor:</span>
                <strong className="text-brand-text print:text-black">{PROJECT_DATA.certificate.supervisorSignature}</strong>
              </div>
              <div>
                <span className="text-brand-muted block print:text-gray-600">Institutional Head:</span>
                <strong className="text-brand-text print:text-black">{PROJECT_DATA.certificate.principalSignature}</strong>
              </div>
            </div>
          </div>

          {/* Privacy & Ethics Pledge Footer */}
          <div className="pt-4 border-t border-brand-border flex items-center justify-between text-[11px] font-mono text-brand-muted print:text-gray-600">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-safe" />
              100% Client-Side On-Device Inference · Zero Cloud Storage
            </span>
            <span>Generated: {new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
