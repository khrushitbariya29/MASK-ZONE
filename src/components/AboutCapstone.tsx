import React, { useState } from 'react';
import {
  ChevronDown,
  FileText,
  BookOpen,
  Award,
  HeartHandshake,
  GraduationCap,
  Building2,
  Star,
  Copy,
  Check,
  Send,
} from 'lucide-react';
import { PROJECT_DATA, TeamMember } from '../content/projectData';
import { CONFIG } from '../config';
import { PlaceholderBlock } from './PlaceholderBlock';
import { Modal } from './Modal';
import { useReveal } from '../hooks/useReveal';

interface AboutCapstoneProps {
  onOpenLogbook: () => void;
  onOpenGlossary: () => void;
}

type AccordionKey = 'scoping' | 'solution-ethics' | 'testing' | 'timeline' | 'logbook-notes';

export const AboutCapstone: React.FC<AboutCapstoneProps> = ({
  onOpenLogbook,
  onOpenGlossary,
}) => {
  const { ref, isVisible } = useReveal(0.08);
  const [openAccordions, setOpenAccordions] = useState<Record<AccordionKey, boolean>>({
    scoping: false,
    'solution-ethics': false,
    testing: false,
    timeline: false,
    'logbook-notes': false,
  });

  const [selectedPhoto, setSelectedPhoto] = useState<TeamMember | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showAcknowledgment, setShowAcknowledgment] = useState(false);

  // Local feedback form state (preserved from Testing.tsx)
  const [accuracyRating, setAccuracyRating] = useState<number>(5);
  const [easeRating, setEaseRating] = useState<number>(5);
  const [comments, setComments] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [copiedFeedback, setCopiedFeedback] = useState<boolean>(false);

  const toggleAccordion = (key: AccordionKey) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleCopyFeedback = () => {
    const text = `Face Mask Detection Feedback:\nAccuracy Rating: ${accuracyRating}/5\nEase of Use Rating: ${easeRating}/5\nUser Notes: ${comments || 'No additional comments provided'}\nEvaluated locally on client prototype.`;
    navigator.clipboard.writeText(text);
    setCopiedFeedback(true);
    setTimeout(() => setCopiedFeedback(false), 2500);
  };

  return (
    <section id="about" className="py-12 sm:py-16 border-t border-brand-border/70">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-primary">
              CBSE Class XII AI Capstone · Code 843
            </p>
            <h2 className="text-fluid-h2 text-brand-text mt-1">
              About the project & capstone logbook
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted">
              {PROJECT_DATA.classGrade} · {PROJECT_DATA.school} · Session {PROJECT_DATA.academicYear} ({PROJECT_DATA.board})
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={onOpenLogbook} className="btn-primary">
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Official Logbook PDF</span>
            </button>
            <button type="button" onClick={onOpenGlossary} className="btn-secondary">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>AI Glossary</span>
            </button>
          </div>
        </div>

        {/* Team & Mentors */}
        <div className="mb-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECT_DATA.team.map((member) => (
              <article key={member.name} className="card p-4 sm:p-5 flex items-start gap-4">
                <button
                  type="button"
                  onClick={() => member.image && setSelectedPhoto(member)}
                  className="w-[76px] h-[95px] rounded-xl overflow-hidden border border-brand-border bg-brand-surface-2 shrink-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-primary"
                  aria-label={`View larger portrait of ${member.name}`}
                >
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={`${member.name} portrait`}
                      width={76}
                      height={95}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="w-full h-full flex items-center justify-center font-bold text-sm text-brand-text">
                      {member.initials}
                    </span>
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-sm sm:text-base text-brand-text leading-snug">
                    {member.name}
                  </h3>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {member.roles.map((role) => (
                      <span
                        key={role}
                        className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-brand-surface-2 border border-brand-border text-brand-primary"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-brand-muted mt-2 leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}

            {/* Faculty Supervision Card (completes 6-card balanced 3x2 grid) */}
            <article className="card p-4 sm:p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-brand-primary font-semibold uppercase">
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{PROJECT_DATA.teacher.role}</span>
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-brand-text mt-0.5">
                    {PROJECT_DATA.teacher.name}
                  </h3>
                  <p className="text-xs text-brand-muted">{PROJECT_DATA.teacher.department}</p>
                  {CONFIG.SHOW_TEACHER_EMAIL && (
                    <p className="text-xs font-mono text-brand-primary mt-0.5">
                      {CONFIG.TEACHER_EMAIL}
                    </p>
                  )}
                </div>

                <div className="pt-2.5 border-t border-brand-border">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-brand-primary font-semibold uppercase">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{PROJECT_DATA.principal.role}</span>
                  </div>
                  <p className="font-bold text-sm text-brand-text mt-0.5">
                    {PROJECT_DATA.principal.name}
                  </p>
                  <p className="text-xs text-brand-muted">{PROJECT_DATA.school}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-brand-border">
                <button
                  type="button"
                  onClick={() => setShowCertificate(true)}
                  className="min-h-[44px] px-3 rounded-xl border border-brand-border bg-brand-surface-2/60 hover:border-brand-primary text-xs font-semibold text-brand-text inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                  <span>Certificate</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAcknowledgment(true)}
                  className="min-h-[44px] px-3 rounded-xl border border-brand-border bg-brand-surface-2/60 hover:border-brand-primary text-xs font-semibold text-brand-text inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <HeartHandshake className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                  <span>Acknowledgment</span>
                </button>
              </div>
            </article>
          </div>
        </div>

        {/* Condensed Logbook Accordions */}
        <div className="space-y-3" aria-label="Capstone Logbook Details">
          {/* 1. Problem Scoping & Empathy Map */}
          <div className="card overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('scoping')}
              aria-expanded={openAccordions.scoping}
              aria-controls="acc-scoping"
              className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between text-left hover:bg-brand-surface-2/40 transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-bold text-sm sm:text-base text-brand-text">
                  1. Problem Scoping, Comparison & Stakeholder Empathy Map
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">
                  Today vs AI workflow, plus Say / Think / Do / Feel stakeholder findings
                </p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-brand-muted shrink-0 transition-transform ${
                  openAccordions.scoping ? 'rotate-180 text-brand-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openAccordions.scoping && (
              <div id="acc-scoping" className="p-5 pt-2 border-t border-brand-border space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-brand-surface-2/40 border border-brand-border">
                    <h4 className="font-bold text-sm text-brand-danger mb-2">Today (Manual Checks)</h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-brand-muted list-disc list-inside">
                      {PROJECT_DATA.comparison.today.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-surface-2/40 border border-brand-border">
                    <h4 className="font-bold text-sm text-brand-safe mb-2">With AI (Automated Vision)</h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-brand-muted list-disc list-inside">
                      {PROJECT_DATA.comparison.withAi.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border">
                    <span className="font-mono text-xs font-bold text-brand-primary block mb-1">WHAT USERS SAY</span>
                    <p className="text-brand-text italic">&ldquo;{PROJECT_DATA.empathy.say}&rdquo;</p>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border">
                    <span className="font-mono text-xs font-bold text-brand-primary block mb-1">WHAT USERS THINK</span>
                    <p className="text-brand-text italic">&ldquo;{PROJECT_DATA.empathy.think}&rdquo;</p>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border">
                    <span className="font-mono text-xs font-bold text-brand-primary block mb-1">WHAT USERS DO</span>
                    <p className="text-brand-text">{PROJECT_DATA.empathy.do}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border">
                    <span className="font-mono text-xs font-bold text-brand-primary block mb-2">WHAT USERS FEEL</span>
                    <div className="flex flex-wrap gap-1.5">
                      {PROJECT_DATA.empathy.feel.map((feeling) => (
                        <span
                          key={feeling}
                          className="px-2.5 py-0.5 rounded-full text-xs bg-brand-surface border border-brand-border text-brand-text"
                        >
                          {feeling}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. Brainstorming, Data Plan & Ethics */}
          <div className="card overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('solution-ethics')}
              aria-expanded={openAccordions['solution-ethics']}
              aria-controls="acc-solution-ethics"
              className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between text-left hover:bg-brand-surface-2/40 transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-bold text-sm sm:text-base text-brand-text">
                  2. Brainstormed Ideas, Ethical Data Plan & AI Ethics Pillars
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">
                  5 candidate ideas evaluated, data acquisition matrix, and 5 ethics commitments
                </p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-brand-muted shrink-0 transition-transform ${
                  openAccordions['solution-ethics'] ? 'rotate-180 text-brand-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openAccordions['solution-ethics'] && (
              <div id="acc-solution-ethics" className="p-5 pt-2 border-t border-brand-border space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {PROJECT_DATA.brainstormedIdeas.map((idea) => (
                    <div
                      key={idea.id}
                      className={`p-3.5 rounded-xl border text-xs ${
                        idea.selected
                          ? 'border-brand-primary bg-brand-primary/10'
                          : 'border-brand-border bg-brand-surface-2/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-brand-muted">Idea 0{idea.id}</span>
                        {idea.selected && (
                          <span className="font-mono text-[10px] font-bold text-brand-primary">CHOSEN</span>
                        )}
                      </div>
                      <strong className="text-brand-text block mb-1">{idea.title}</strong>
                      <p className="text-brand-muted leading-relaxed">{idea.rationale}</p>
                    </div>
                  ))}
                </div>

                {/* Data Acquisition Table */}
                <div className="overflow-x-auto rounded-xl border border-brand-border">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-brand-surface-2/70 font-mono text-brand-muted">
                      <tr>
                        <th className="p-3">Need</th>
                        <th className="p-3">Source</th>
                        <th className="p-3">Owner</th>
                        <th className="p-3">Permission</th>
                        <th className="p-3">Ethics Addressed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border">
                      {PROJECT_DATA.dataPlan.map((row) => (
                        <tr key={row.need}>
                          <td className="p-3 font-semibold text-brand-text">{row.need}</td>
                          <td className="p-3 text-brand-text">{row.source}</td>
                          <td className="p-3 text-brand-muted">{row.owner}</td>
                          <td className="p-3 font-mono text-brand-safe">{row.permission}</td>
                          <td className="p-3 text-brand-muted">{row.ethics.join(', ')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 5 Ethics Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {PROJECT_DATA.ethicsPillars.map((pillar) => (
                    <div key={pillar.title} className="p-3.5 rounded-xl bg-brand-surface-2/30 border border-brand-border text-xs">
                      <strong className="text-brand-text block mb-1">{pillar.title}</strong>
                      <p className="text-brand-muted leading-relaxed">{pillar.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Testing Feedback Grid & Local Form */}
          <div className="card overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('testing')}
              aria-expanded={openAccordions.testing}
              aria-controls="acc-testing"
              className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between text-left hover:bg-brand-surface-2/40 transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-bold text-sm sm:text-base text-brand-text">
                  3. User Testing Feedback Grid & Local Evaluation Form
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">
                  Logbook feedback matrix plus interactive local evaluator rating form
                </p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-brand-muted shrink-0 transition-transform ${
                  openAccordions.testing ? 'rotate-180 text-brand-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openAccordions.testing && (
              <div id="acc-testing" className="p-5 pt-2 border-t border-brand-border space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border">
                    <strong className="text-brand-safe block mb-1">What Works</strong>
                    <p className="text-brand-text">{PROJECT_DATA.testingFeedback.whatWorks}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border">
                    <strong className="text-brand-warn block mb-1">What Needs Improvement</strong>
                    <p className="text-brand-text">{PROJECT_DATA.testingFeedback.needsChange}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border">
                    <strong className="text-brand-primary block mb-1">Questions Raised</strong>
                    <ul className="list-disc list-inside space-y-1 text-brand-muted">
                      {PROJECT_DATA.testingFeedback.questions.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border">
                    <strong className="text-brand-primary block mb-1">Future Ideas</strong>
                    <p className="text-brand-text">{PROJECT_DATA.testingFeedback.ideas}</p>
                  </div>
                </div>

                {/* Local Feedback Form */}
                <div className="p-4 sm:p-5 rounded-2xl bg-brand-surface-2/30 border border-brand-border max-w-2xl">
                  <h4 className="font-bold text-sm text-brand-text mb-3">
                    Local Evaluator Feedback Form
                  </h4>

                  {!isSubmitted ? (
                    <form onSubmit={handleSubmitFeedback} className="space-y-4">
                      <div>
                        <span id="acc-rating-label" className="block text-xs font-medium text-brand-muted mb-1.5">
                          1. Model responsiveness accuracy ({accuracyRating}/5)
                        </span>
                        <div className="flex items-center gap-1" role="radiogroup" aria-labelledby="acc-rating-label">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setAccuracyRating(star)}
                              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg cursor-pointer"
                              aria-label={`Rate accuracy ${star} out of 5`}
                              aria-checked={accuracyRating === star}
                              role="radio"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  star <= accuracyRating ? 'text-amber-400 fill-amber-400' : 'text-brand-border'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span id="ease-rating-label" className="block text-xs font-medium text-brand-muted mb-1.5">
                          2. Ease of use ({easeRating}/5)
                        </span>
                        <div className="flex items-center gap-1" role="radiogroup" aria-labelledby="ease-rating-label">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setEaseRating(star)}
                              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg cursor-pointer"
                              aria-label={`Rate ease of use ${star} out of 5`}
                              aria-checked={easeRating === star}
                              role="radio"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  star <= easeRating ? 'text-amber-400 fill-amber-400' : 'text-brand-border'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="evaluator-comments" className="block text-xs font-medium text-brand-muted mb-1.5">
                          3. Observations
                        </label>
                        <textarea
                          id="evaluator-comments"
                          value={comments}
                          onChange={(e) => setComments(e.target.value)}
                          rows={2}
                          placeholder="Add notes on lighting, mask detection, or usability..."
                          className="w-full text-sm p-3 rounded-xl bg-brand-surface border border-brand-border text-brand-text"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] text-brand-muted">
                          Saved locally in this browser session only.
                        </span>
                        <button type="submit" className="btn-primary">
                          <Send className="w-4 h-4" aria-hidden="true" />
                          <span>Record Locally</span>
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-3 text-xs">
                      <p className="text-brand-safe font-semibold">
                        Recorded locally: Accuracy {accuracyRating}/5, Ease {easeRating}/5.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={handleCopyFeedback} className="btn-primary">
                          {copiedFeedback ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                          <span>{copiedFeedback ? 'Copied' : 'Copy Feedback'}</span>
                        </button>
                        <button type="button" onClick={() => setIsSubmitted(false)} className="btn-secondary">
                          Reset
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 4. Project Timeline & Meeting Minutes */}
          <div className="card overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('timeline')}
              aria-expanded={openAccordions.timeline}
              aria-controls="acc-timeline"
              className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between text-left hover:bg-brand-surface-2/40 transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-bold text-sm sm:text-base text-brand-text">
                  4. Project Timeline (8 Phases) & Meeting Minutes
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">
                  Planned schedule (Sep–Dec 2026) and documented Meeting #2 & #3 records
                </p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-brand-muted shrink-0 transition-transform ${
                  openAccordions.timeline ? 'rotate-180 text-brand-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openAccordions.timeline && (
              <div id="acc-timeline" className="p-5 pt-2 border-t border-brand-border space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {PROJECT_DATA.timeline.map((phase) => (
                    <div key={phase.id} className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-brand-primary font-bold">
                        <span>Phase 0{phase.id}</span>
                        <span>{phase.hours}h</span>
                      </div>
                      <h4 className="font-bold text-sm text-brand-text">{phase.phase}</h4>
                      <p className="text-[11px] font-mono text-brand-muted">Planned: {phase.plannedDates}</p>
                      <p className="text-brand-muted leading-relaxed">{phase.description}</p>
                      <p className="text-[11px] text-brand-text pt-1 border-t border-brand-border/60">
                        Lead: {phase.ownerRole}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PROJECT_DATA.meetings.map((m) => (
                    <div key={m.number} className="p-4 rounded-xl bg-brand-surface-2/30 border border-brand-border text-xs space-y-2">
                      <div className="flex justify-between font-mono text-brand-primary font-bold">
                        <span>Meeting #{m.number}</span>
                        <span>{m.date}</span>
                      </div>
                      <h4 className="font-bold text-sm text-brand-text">{m.topic}</h4>
                      <ul className="list-disc list-inside space-y-1 text-brand-muted">
                        {m.agenda.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-brand-text pt-2 border-t border-brand-border/60">
                        Action: {m.assignedTask}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 5. Editable Capstone Logbook Notes (Preserved PlaceholderBlocks) */}
          <div className="card overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('logbook-notes')}
              aria-expanded={openAccordions['logbook-notes']}
              aria-controls="acc-logbook-notes"
              className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between text-left hover:bg-brand-surface-2/40 transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-bold text-sm sm:text-base text-brand-text">
                  5. Editable Student Logbook Chapters (Team Draft Notes)
                </h3>
                <p className="text-xs text-brand-muted mt-0.5">
                  View, copy, or edit saved logbook notes (Problem statement, interviews, testing & reflections)
                </p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-brand-muted shrink-0 transition-transform ${
                  openAccordions['logbook-notes'] ? 'rotate-180 text-brand-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openAccordions['logbook-notes'] && (
              <div id="acc-logbook-notes" className="p-5 pt-2 border-t border-brand-border grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.values(PROJECT_DATA.placeholders).map((ph) => (
                  <PlaceholderBlock
                    key={ph.key}
                    placeholderKey={ph.key}
                    label={ph.label}
                    docRef={ph.docRef}
                    hint={ph.hint}
                    defaultText={ph.defaultText}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      <Modal
        isOpen={showCertificate}
        onClose={() => setShowCertificate(false)}
        title={PROJECT_DATA.certificate.title}
        maxWidth="max-w-3xl"
      >
        <div className="text-center space-y-5 p-4 rounded-2xl bg-brand-surface-2/40 border border-brand-border">
          <p className="text-xs font-mono uppercase tracking-wider text-brand-primary font-bold">
            {PROJECT_DATA.certificate.subtitle}
          </p>
          <h4 className="font-bold text-xl text-brand-text">Galaxy English Medium School</h4>
          <p className="text-sm text-brand-text leading-relaxed italic max-w-xl mx-auto">
            &ldquo;{PROJECT_DATA.certificate.text}&rdquo;
          </p>
          <div className="pt-4 border-t border-brand-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-xs font-mono">
            <div>
              <span className="text-brand-muted block">Project Supervisor:</span>
              <strong className="text-brand-text">{PROJECT_DATA.certificate.supervisorSignature}</strong>
            </div>
            <div>
              <span className="text-brand-muted block">Institutional Head:</span>
              <strong className="text-brand-text">{PROJECT_DATA.certificate.principalSignature}</strong>
            </div>
          </div>
          <button type="button" onClick={() => setShowCertificate(false)} className="btn-primary">
            Close Certificate
          </button>
        </div>
      </Modal>

      {/* Acknowledgment Modal */}
      <Modal
        isOpen={showAcknowledgment}
        onClose={() => setShowAcknowledgment(false)}
        title={PROJECT_DATA.acknowledgment.title}
      >
        <div className="space-y-4">
          <p className="text-sm text-brand-text leading-relaxed">
            {PROJECT_DATA.acknowledgment.text}
          </p>
          <p className="p-3 rounded-xl bg-brand-surface-2 border border-brand-border text-xs font-mono text-brand-muted">
            Presented by {PROJECT_DATA.classGrade} ({PROJECT_DATA.academicYear}), {PROJECT_DATA.school}.
          </p>
          <div className="flex justify-end">
            <button type="button" onClick={() => setShowAcknowledgment(false)} className="btn-primary">
              Close
            </button>
          </div>
        </div>
      </Modal>

      {/* HD Team Portrait Modal */}
      <Modal
        isOpen={Boolean(selectedPhoto)}
        onClose={() => setSelectedPhoto(null)}
        title={selectedPhoto ? `Team Member · ${selectedPhoto.name}` : ''}
        maxWidth="max-w-md"
      >
        {selectedPhoto && (
          <div className="text-center space-y-4">
            <div className="mx-auto w-56 h-72 rounded-2xl overflow-hidden border border-brand-border bg-brand-surface-2">
              <img
                src={selectedPhoto.image}
                alt={`${selectedPhoto.name} portrait`}
                width={224}
                height={288}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-bold text-lg text-brand-text">{selectedPhoto.name}</h4>
              <div className="flex flex-wrap justify-center gap-1.5 mt-2">
                {selectedPhoto.roles.map((role) => (
                  <span
                    key={role}
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-brand-surface-2 border border-brand-border text-brand-primary"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
            <button type="button" onClick={() => setSelectedPhoto(null)} className="btn-primary">
              Close
            </button>
          </div>
        )}
      </Modal>
    </section>
  );
};
