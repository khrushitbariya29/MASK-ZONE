import React, { useState } from 'react';
import { Award, HeartHandshake, ChevronDown, Sparkles, ZoomIn, GraduationCap, Building2 } from 'lucide-react';
import { PROJECT_DATA, TeamMember } from '../content/projectData';
import { CONFIG } from '../config';
import { Modal } from './Modal';
import { LiquidCard } from './LiquidCard';
import { ScrambleText } from './MotionPrimitives';

export const Team: React.FC = () => {
  const [expandedMember, setExpandedMember] = useState<string | null>(null);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [showAcknowledgment, setShowAcknowledgment] = useState<boolean>(false);
  const [selectedPhoto, setSelectedPhoto] = useState<TeamMember | null>(null);

  const avatarGradients = [
    'from-cyan-400 to-blue-600',
    'from-blue-500 to-violet-600',
    'from-emerald-400 to-cyan-500',
    'from-violet-500 to-fuchsia-500',
    'from-amber-400 to-orange-500',
  ];

  const toggleExpand = (name: string) => {
    setExpandedMember(expandedMember === name ? null : name);
  };

  return (
    <section id="team" className="py-12 md:py-16 relative border-t border-white/[0.08]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-cyan mb-3">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <ScrambleText text="07 · CLASS XII A TEAM & MENTORSHIP" />
          </div>
          <h2 className="text-fluid-h2 text-brand-text">
            Meet the student innovators <span className="gradient-text">behind Mask Zone AI.</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-brand-muted">
            Galaxy English Medium School, Fudam, Diu · CBSE Subject Code 843 · Session 2026–2027
          </p>
        </div>

        {/* 5 Symmetrical Team Member Cards (3 top col-span-2 + 2 bottom col-span-3 = zero side gaps) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
          {PROJECT_DATA.team.map((member, idx) => {
            const isExpanded = expandedMember === member.name;
            const gradient = avatarGradients[idx % avatarGradients.length];
            const colSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <div
                key={member.name}
                className={`${colSpan} ${idx === 4 ? 'md:col-span-2 lg:col-span-3' : ''} flex`}
              >
                <LiquidCard
                  tilt
                  className={`p-5 sm:p-6 w-full flex flex-col justify-between ${
                    isExpanded ? 'border-brand-cyan/50' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Portrait Thumbnail */}
                    {member.image ? (
                      <button
                        type="button"
                        onClick={() => setSelectedPhoto(member)}
                        className="relative w-[82px] h-[102px] sm:w-[90px] sm:h-[112px] shrink-0 rounded-2xl overflow-hidden border border-white/20 bg-white/[0.04] hover:border-brand-cyan/60 transition-all cursor-pointer group/photo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                        title={`View HD portrait of ${member.name}`}
                        aria-label={`View portrait of ${member.name}`}
                      >
                        <img
                          src={member.image}
                          alt={member.name}
                          width={90}
                          height={112}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover/photo:scale-105"
                          onError={(e) => {
                            const target = e.currentTarget;
                            target.style.display = 'none';
                            const fallback = target.nextElementSibling as HTMLElement | null;
                            if (fallback) fallback.style.display = 'flex';
                          }}
                        />
                        <div
                          className={`w-full h-full bg-gradient-to-tr ${gradient} hidden items-center justify-center text-white font-heading font-bold text-xl`}
                          aria-hidden="true"
                        >
                          {member.initials}
                        </div>
                        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/photo:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                          <ZoomIn className="w-5 h-5 text-white" aria-hidden="true" />
                        </div>
                      </button>
                    ) : (
                      <div className="w-[82px] h-[102px] sm:w-[90px] sm:h-[112px] shrink-0 rounded-2xl overflow-hidden border border-white/20">
                        <div
                          className={`w-full h-full bg-gradient-to-tr ${gradient} flex items-center justify-center text-white font-heading font-bold text-xl`}
                        >
                          {member.initials}
                        </div>
                      </div>
                    )}

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text leading-snug">
                        {member.name}
                      </h3>

                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {member.roles.map((role) => (
                          <span
                            key={role}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-brand-cyan/10 border border-brand-cyan/25 text-brand-cyan"
                          >
                            {role}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(member.name)}
                        aria-expanded={isExpanded}
                        className="mt-2.5 min-h-[38px] inline-flex items-center gap-1.5 text-xs font-mono text-brand-muted hover:text-brand-cyan transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide duties' : 'Flip role duties'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-brand-cyan' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-3.5 border-t border-white/10 text-xs sm:text-sm text-brand-muted leading-relaxed">
                      <span className="font-mono text-[10px] text-brand-cyan font-bold uppercase tracking-wider block mb-1">
                        Logbook Responsibilities:
                      </span>
                      {member.description}
                    </div>
                  )}
                </LiquidCard>
              </div>
            );
          })}
        </div>

        {/* School & Faculty Mentorship Strip */}
        <LiquidCard className="p-5 sm:p-6 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-[11px] font-mono text-brand-cyan font-bold uppercase tracking-wider block mb-1">
                OFFICIAL CBSE SUPERVISION &amp; SCHOOL BADGE
              </span>
              <h3 className="font-heading font-bold text-xl text-brand-text">
                {PROJECT_DATA.school}
              </h3>
              <p className="text-xs sm:text-sm text-brand-muted mt-1">
                {PROJECT_DATA.classGrade} · {PROJECT_DATA.board} · {PROJECT_DATA.platform}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto">
              <div className="glass-subtle p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-brand-cyan mb-1">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{PROJECT_DATA.teacher.role}</span>
                </div>
                <div className="font-heading font-bold text-sm text-brand-text">
                  {PROJECT_DATA.teacher.name}
                </div>
                <div className="text-xs text-brand-muted">{PROJECT_DATA.teacher.department}</div>
                {CONFIG.SHOW_TEACHER_EMAIL && (
                  <div className="mt-1 text-xs text-brand-cyan font-mono">{CONFIG.TEACHER_EMAIL}</div>
                )}
              </div>

              <div className="glass-subtle p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-brand-violet mb-1">
                  <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{PROJECT_DATA.principal.role}</span>
                </div>
                <div className="font-heading font-bold text-sm text-brand-text">
                  {PROJECT_DATA.principal.name}
                </div>
                <div className="text-xs text-brand-muted">{PROJECT_DATA.school}</div>
              </div>
            </div>
          </div>
        </LiquidCard>

        {/* Certificate & Acknowledgment Triggers */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => setShowCertificate(true)}
            className="btn-secondary text-xs sm:text-sm border-brand-cyan/35 text-brand-cyan"
          >
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>View CBSE Completion Certificate</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAcknowledgment(true)}
            className="btn-secondary text-xs sm:text-sm"
          >
            <HeartHandshake className="w-4 h-4 text-brand-violet" aria-hidden="true" />
            <span>Read Acknowledgment</span>
          </button>
        </div>
      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <Modal
          isOpen={showCertificate}
          onClose={() => setShowCertificate(false)}
          title={PROJECT_DATA.certificate.title}
          maxWidth="max-w-3xl"
        >
          <div className="p-5 sm:p-7 rounded-2xl bg-white/[0.03] border border-brand-cyan/30 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-brand-cyan/10 border border-brand-cyan/40 flex items-center justify-center mx-auto text-brand-cyan">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="font-heading font-bold text-2xl text-brand-text">
                Galaxy English Medium School
              </h3>
              <p className="text-xs font-mono text-brand-muted">
                Fudam, Diu · Affiliated to CBSE, New Delhi
              </p>
            </div>

            <p className="text-sm sm:text-base text-brand-text leading-relaxed max-w-xl mx-auto italic px-2">
              &ldquo;{PROJECT_DATA.certificate.text}&rdquo;
            </p>

            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left text-xs font-mono">
              <div className="border-l-2 border-brand-cyan pl-3">
                <span className="text-brand-muted block">Project Supervisor:</span>
                <strong className="text-brand-text block">{PROJECT_DATA.certificate.supervisorSignature}</strong>
              </div>
              <div className="border-l-2 border-brand-violet pl-3">
                <span className="text-brand-muted block">Institutional Head:</span>
                <strong className="text-brand-text block">{PROJECT_DATA.certificate.principalSignature}</strong>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowCertificate(false)}
                className="btn-primary text-xs"
              >
                Close Certificate
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Acknowledgment Modal */}
      {showAcknowledgment && (
        <Modal
          isOpen={showAcknowledgment}
          onClose={() => setShowAcknowledgment(false)}
          title={PROJECT_DATA.acknowledgment.title}
        >
          <div className="space-y-4">
            <p className="text-sm text-brand-text leading-relaxed">
              {PROJECT_DATA.acknowledgment.text}
            </p>
            <div className="p-4 rounded-xl glass-subtle text-xs text-brand-muted font-mono">
              Presented by Class XII A (2026–2027), Galaxy English Medium School, Fudam, Diu.
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowAcknowledgment(false)}
                className="btn-primary text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Portrait HD Zoom Modal */}
      {selectedPhoto && (
        <Modal
          isOpen={!!selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          title={`Team Member · ${selectedPhoto.name}`}
          maxWidth="max-w-md"
        >
          <div className="p-4 text-center space-y-4">
            <div className="relative mx-auto w-64 h-80 rounded-2xl overflow-hidden border-2 border-brand-cyan/40 bg-[#070B14]">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.name}
                width={256}
                height={320}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-brand-text">
                {selectedPhoto.name}
              </h3>
              <div className="flex flex-wrap justify-center gap-1.5 mt-2">
                {selectedPhoto.roles.map((role) => (
                  <span
                    key={role}
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-brand-cyan/10 border border-brand-cyan/25 text-brand-cyan"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="btn-primary text-xs"
            >
              Close Portrait
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
};
