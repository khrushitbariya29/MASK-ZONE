import React, { useEffect, useRef } from 'react';
import { Printer, X, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';

interface LogbookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogbookModal: React.FC<LogbookModalProps> = ({ isOpen, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 print:p-0 print:bg-white print:static"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logbook-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-brand-surface border border-brand-border rounded-3xl shadow-2xl overflow-hidden print:border-none print:shadow-none print:max-w-none print:w-full print:bg-white print:text-black">
        {/* Action Header (Hidden in Print) */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-brand-border bg-brand-surface-2/60 print:hidden">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-brand-primary/10 border border-brand-primary/30 text-brand-primary">
              <Award className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="logbook-modal-title" className="font-bold text-base sm:text-lg text-brand-text">
                Official AI Capstone Project Logbook
              </h2>
              <p className="text-xs font-mono text-brand-muted">
                {PROJECT_DATA.classGrade} · {PROJECT_DATA.school} · CBSE {PROJECT_DATA.academicYear}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={handlePrint} className="btn-primary">
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-brand-border text-brand-muted hover:text-brand-text hover:bg-brand-surface transition-colors cursor-pointer"
              aria-label="Close logbook"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-10 space-y-8 max-h-[82vh] overflow-y-auto print:max-h-none print:overflow-visible text-sm text-brand-text print:text-black">
          <div className="text-center pb-8 border-b-2 border-brand-primary/40 space-y-3">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-brand-primary/15 text-brand-primary border border-brand-primary/40 mb-2">
              {PROJECT_DATA.coverBadge}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {PROJECT_DATA.title}
            </h2>
            <p className="text-base text-brand-muted italic max-w-xl mx-auto print:text-gray-700">
              &ldquo;{PROJECT_DATA.heroSubtitle}&rdquo;
            </p>
            <div className="pt-3 font-mono text-xs text-brand-muted space-y-1 print:text-gray-600">
              <p className="font-bold text-brand-text print:text-black">{PROJECT_DATA.school}</p>
              <p>{PROJECT_DATA.classGrade} · Session {PROJECT_DATA.academicYear} · {PROJECT_DATA.board}</p>
              <p>Platform: {PROJECT_DATA.platform}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-brand-surface-2/40 border border-brand-border print:bg-gray-50 print:border-gray-300">
            <div>
              <span className="text-[11px] font-mono text-brand-muted uppercase block">Computer Science Teacher & Supervisor</span>
              <strong className="text-base text-brand-text print:text-black">{PROJECT_DATA.teacher.name}</strong>
              <p className="text-xs text-brand-muted print:text-gray-600">{PROJECT_DATA.teacher.department}</p>
            </div>
            <div>
              <span className="text-[11px] font-mono text-brand-muted uppercase block">Institutional Head</span>
              <strong className="text-base text-brand-text print:text-black">{PROJECT_DATA.principal.name}</strong>
              <p className="text-xs text-brand-muted print:text-gray-600">Principal, Galaxy English Medium School</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg text-brand-primary print:text-teal-700">
              01. Capstone Team & Role Allocations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {PROJECT_DATA.team.map((m) => (
                <div key={m.name} className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border/60 text-center print:border-gray-300 print:bg-white">
                  <div className="w-12 h-14 rounded-xl mx-auto mb-2 overflow-hidden border border-brand-border">
                    {m.image ? (
                      <img src={m.image} alt={`${m.name} portrait`} width={48} height={56} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-brand-primary/20 flex items-center justify-center font-bold text-xs">{m.initials}</div>
                    )}
                  </div>
                  <strong className="block text-xs font-bold text-brand-text print:text-black">{m.name}</strong>
                  <span className="text-[10px] font-mono text-brand-primary block print:text-teal-700">{m.roles.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-lg text-brand-primary print:text-teal-700">
              02. Problem Statement & Local Scoping
            </h3>
            <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border space-y-2 print:bg-gray-50 print:border-gray-300">
              <strong className="text-xs font-mono text-brand-muted uppercase block">Core Problem Statement:</strong>
              <p className="italic leading-relaxed text-sm">
                &ldquo;{PROJECT_DATA.placeholders.problemStatement.defaultText}&rdquo;
              </p>
              <div className="pt-2 text-xs text-brand-muted whitespace-pre-line leading-relaxed print:text-gray-700">
                {PROJECT_DATA.placeholders.localIssues.defaultText}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-lg text-brand-primary print:text-teal-700">
              03. Stakeholder Empathy Mapping
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">What Users SAY:</strong>
                <p className="italic text-brand-muted print:text-gray-700">&ldquo;{PROJECT_DATA.empathy.say}&rdquo;</p>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">What Users THINK:</strong>
                <p className="italic text-brand-muted print:text-gray-700">&ldquo;{PROJECT_DATA.empathy.think}&rdquo;</p>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">What Users DO:</strong>
                <p className="text-brand-muted print:text-gray-700">{PROJECT_DATA.empathy.do}</p>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">What Users FEEL:</strong>
                <div className="flex flex-wrap gap-1 mt-1">
                  {PROJECT_DATA.empathy.feel.map((f) => (
                    <span key={f} className="px-1.5 py-0.5 rounded bg-brand-surface border border-brand-border text-[10px]">{f}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-lg text-brand-primary print:text-teal-700">
              04. 7 Verified Advantages of the Mask Detection Model
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {PROJECT_DATA.benefits.map((b) => (
                <div key={b.id} className="p-2.5 rounded-lg bg-brand-surface-2/30 border border-brand-border flex items-start gap-2 print:border-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-brand-safe shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-brand-text block print:text-black">{b.id}. {b.title}</strong>
                    <span className="text-brand-muted print:text-gray-600">{b.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-lg text-brand-primary print:text-teal-700">
              05. Ethical Data Plan Table
            </h3>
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
                {PROJECT_DATA.dataPlan.map((row) => (
                  <tr key={row.need} className="border-b border-brand-border/60">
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

          <div className="space-y-3">
            <h3 className="font-bold text-lg text-brand-primary print:text-teal-700">
              06. Testing Feedback Grid
            </h3>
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
                  {PROJECT_DATA.testingFeedback.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-brand-surface-2/30 border border-brand-border print:border-gray-300">
                <strong className="text-brand-primary block mb-1">Ideas Generated:</strong>
                <p className="text-brand-muted print:text-gray-700">{PROJECT_DATA.testingFeedback.ideas}</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-brand-surface-2/40 border-2 border-brand-primary/40 text-center space-y-4 print:border-gray-400 print:bg-white">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-primary block print:text-teal-700">
              {PROJECT_DATA.certificate.subtitle}
            </span>
            <h3 className="font-bold text-xl text-brand-text print:text-black">
              {PROJECT_DATA.certificate.title}
            </h3>
            <p className="text-xs sm:text-sm text-brand-text italic max-w-xl mx-auto px-4 print:text-gray-800">
              &ldquo;{PROJECT_DATA.certificate.text}&rdquo;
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

          <div className="pt-4 border-t border-brand-border flex items-center justify-between text-[11px] font-mono text-brand-muted print:text-gray-600">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-safe" aria-hidden="true" />
              100% Client-Side On-Device Inference · Zero Cloud Storage
            </span>
            <span>Generated: {new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
