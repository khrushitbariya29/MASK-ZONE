import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, HeartHandshake, ChevronDown, Sparkles, ZoomIn, GraduationCap, Building2 } from 'lucide-react';
import { PROJECT_DATA, TeamMember } from '../content/projectData';
import { CONFIG } from '../config';
import { Modal } from './Modal';
import { PlaceholderBlock } from './PlaceholderBlock';

export const Team: React.FC = () => {
  const [expandedMember, setExpandedMember] = useState<string | null>(null);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [showAcknowledgment, setShowAcknowledgment] = useState<boolean>(false);
  const [selectedPhoto, setSelectedPhoto] = useState<TeamMember | null>(null);

  // Gradient colors for fallback avatars
  const avatarGradients = [
    'from-teal-400 to-sky-500',
    'from-blue-500 to-indigo-600',
    'from-emerald-400 to-teal-600',
    'from-purple-500 to-pink-500',
    'from-amber-400 to-orange-500',
  ];

  const toggleExpand = (name: string) => {
    setExpandedMember(expandedMember === name ? null : name);
  };

  const renderMemberCard = (member: TeamMember, idx: number, extraClasses = '') => {
    const isExpanded = expandedMember === member.name;
    const gradient = avatarGradients[idx % avatarGradients.length];

    return (
      <motion.div
        key={member.name}
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
        className={`group bento-card rounded-3xl border border-brand-border bg-brand-surface hover:border-brand-primary/50 transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between shadow-mibi-sm hover:shadow-mibi-md w-full h-full ${extraClasses} ${
          isExpanded ? 'ring-1 ring-brand-primary/60 border-brand-primary/60' : ''
        }`}
      >
        {/* Horizontal Flexbox: Photo on LEFT, Name & Info on RIGHT */}
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Member Photo Thumbnail: 4:5 Portrait Aspect Ratio */}
          {member.image ? (
            <button
              type="button"
              onClick={() => setSelectedPhoto(member)}
              className="relative w-[80px] h-[100px] sm:w-[90px] sm:h-[112px] shrink-0 rounded-2xl overflow-hidden shadow-sm border border-brand-border/80 bg-brand-surface-2 group-hover:border-brand-primary/60 transition-all cursor-pointer group/photo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              title={`View HD portrait of ${member.name}`}
              aria-label={`View portrait of ${member.name}`}
            >
              <img
                src={member.image}
                alt={member.name}
                width={90}
                height={112}
                loading="lazy"
                className="w-full h-full object-cover object-center transform transition-transform duration-300 ease-out group-hover/photo:scale-105 motion-reduce:transform-none"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              {/* Hover Zoom Icon Badge */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/photo:opacity-100 transition-opacity flex items-center justify-center text-white pointer-events-none">
                <ZoomIn className="w-5 h-5 text-white drop-shadow" />
              </div>
              <div
                className={`w-full h-full bg-gradient-to-tr ${gradient} hidden items-center justify-center text-white font-heading font-bold text-lg sm:text-xl`}
                aria-hidden="true"
              >
                {member.initials}
              </div>
            </button>
          ) : (
            <div className="relative w-[80px] h-[100px] sm:w-[90px] sm:h-[112px] shrink-0 rounded-2xl overflow-hidden shadow-sm border border-brand-border/80 bg-brand-surface-2">
              <div
                className={`w-full h-full bg-gradient-to-tr ${gradient} flex items-center justify-center text-white font-heading font-bold text-lg sm:text-xl`}
              >
                {member.initials}
              </div>
            </div>
          )}

          {/* Member Info: Vertically Centered on Right */}
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            {/* Full Name */}
            <h3 className="font-heading font-bold text-base sm:text-lg text-brand-text leading-snug tracking-tight">
              {member.name}
            </h3>

            {/* Role Badges */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {member.roles.map((role: string, rIdx: number) => (
                <span
                  key={rIdx}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-brand-surface-2 border border-brand-border text-brand-primary"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* View / Hide Role Duties Toggle */}
            <div className="mt-2.5">
              <button
                type="button"
                onClick={() => toggleExpand(member.name)}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono text-brand-muted hover:text-brand-text transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
                aria-expanded={isExpanded}
                aria-label={`${isExpanded ? 'Hide' : 'View'} role duties for ${member.name}`}
              >
                <span>{isExpanded ? 'Hide role duties' : 'View role duties'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 text-brand-primary ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Role Duties Description */}
        {isExpanded && (
          <div className="mt-4 pt-3.5 border-t border-brand-border/60 animate-fadeIn text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
            <span className="font-mono text-[10px] text-brand-primary font-bold uppercase tracking-wider block mb-1">
              Role Responsibilities & Logbook Duties:
            </span>
            {member.description}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <section id="team" className="py-14 md:py-20 border-t border-brand-border/60 bg-brand-surface/30">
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
            <Sparkles className="w-3.5 h-3.5" />
            <span>12 · THE CAPSTONE TEAM & MENTORSHIP</span>
          </div>
          <h2 className="text-fluid-h2 font-heading font-bold text-brand-text tracking-tight">
            Meet the innovators behind the system.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Class XII A · Galaxy English Medium School, Fudam, Diu · Academic Session 2026–2027
          </p>
        </motion.div>

        {/* Balanced Centered Bento Layout: Always Symmetrical & Harmonious Across Mobile, Tablet & Desktop */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="flex flex-wrap justify-center gap-4 sm:gap-5 mb-10"
        >
          {PROJECT_DATA.team.map((member, idx) => (
            <div
              key={idx}
              className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] flex"
            >
              {renderMemberCard(member, idx)}
            </div>
          ))}
        </motion.div>

        {/* "Guided By" Faculty Strip (Bento Card with Motion Reveal) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="bento-card p-6 sm:p-7 border border-brand-border mb-10 bg-brand-surface shadow-mibi-sm"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-brand-primary font-bold uppercase tracking-wider block mb-1">
                Academic Supervision & Leadership
              </span>
              <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-text">
                Guided by Distinguished Faculty
              </h3>
              <p className="text-xs text-brand-muted mt-1 font-sans">
                Official CBSE Computer Science & AI Mentorship
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto">
              {/* Teacher / Supervisor */}
              <div className="p-4 rounded-2xl bg-brand-surface-2/50 border border-brand-border">
                <div className="flex items-center gap-2 text-[11px] font-mono text-brand-muted mb-1">
                  <GraduationCap className="w-3.5 h-3.5 text-brand-primary" />
                  <span>{PROJECT_DATA.teacher.role}</span>
                </div>
                <div className="font-heading font-bold text-sm text-brand-text">
                  {PROJECT_DATA.teacher.name}
                </div>
                <div className="text-xs text-brand-muted">
                  {PROJECT_DATA.teacher.department}
                </div>
                {CONFIG.SHOW_TEACHER_EMAIL && (
                  <div className="mt-1 text-xs text-brand-primary font-mono">
                    {CONFIG.TEACHER_EMAIL}
                  </div>
                )}
              </div>

              {/* Principal */}
              <div className="p-4 rounded-2xl bg-brand-surface-2/50 border border-brand-border">
                <div className="flex items-center gap-2 text-[11px] font-mono text-brand-muted mb-1">
                  <Building2 className="w-3.5 h-3.5 text-brand-primary" />
                  <span>{PROJECT_DATA.principal.role}</span>
                </div>
                <div className="font-heading font-bold text-sm text-brand-text">
                  {PROJECT_DATA.principal.name}
                </div>
                <div className="text-xs text-brand-muted">
                  {PROJECT_DATA.school}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certificate & Acknowledgment Modals Trigger Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => setShowCertificate(true)}
            className="btn-secondary text-xs sm:text-sm font-semibold border-brand-primary/40 text-brand-primary"
          >
            <Award className="w-4 h-4" />
            <span>View CBSE Completion Certificate</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => setShowAcknowledgment(true)}
            className="px-5 py-3 rounded-2xl btn-secondary text-xs sm:text-sm font-medium flex items-center gap-2 cursor-pointer"
          >
            <HeartHandshake className="w-4 h-4 text-brand-primary" />
            <span>Read Project Acknowledgment</span>
          </motion.button>
        </div>

        {/* Structured Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.collaborationAccount.key}
            label={PROJECT_DATA.placeholders.collaborationAccount.label}
            docRef={PROJECT_DATA.placeholders.collaborationAccount.docRef}
            hint={PROJECT_DATA.placeholders.collaborationAccount.hint}
            defaultText={PROJECT_DATA.placeholders.collaborationAccount.defaultText}
          />
          <PlaceholderBlock
            placeholderKey={PROJECT_DATA.placeholders.memberReflections.key}
            label={PROJECT_DATA.placeholders.memberReflections.label}
            docRef={PROJECT_DATA.placeholders.memberReflections.docRef}
            hint={PROJECT_DATA.placeholders.memberReflections.hint}
            defaultText={PROJECT_DATA.placeholders.memberReflections.defaultText}
          />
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
          <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-b from-brand-surface to-brand-surface-2 border-2 border-brand-primary/30 relative text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-brand-primary/10 border border-brand-primary/40 flex items-center justify-center mx-auto text-brand-primary shadow-apple-sm">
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

            <p className="text-sm sm:text-base text-brand-text leading-relaxed font-serif max-w-xl mx-auto italic px-4">
              "{PROJECT_DATA.certificate.text}"
            </p>

            <div className="pt-6 border-t border-brand-border/80 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left text-xs font-mono">
              <div className="border-l-2 border-brand-primary pl-3">
                <span className="text-brand-muted block">Project Supervisor:</span>
                <strong className="text-brand-text block">{PROJECT_DATA.certificate.supervisorSignature}</strong>
              </div>
              <div className="border-l-2 border-brand-primary pl-3">
                <span className="text-brand-muted block">Institutional Head:</span>
                <strong className="text-brand-text block">{PROJECT_DATA.certificate.principalSignature}</strong>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowCertificate(false)}
                className="px-6 py-2.5 rounded-xl btn-primary text-xs font-semibold cursor-pointer"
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
            <p className="text-sm text-brand-text leading-relaxed font-sans">
              {PROJECT_DATA.acknowledgment.text}
            </p>
            <div className="p-4 rounded-xl bg-brand-surface-2 border border-brand-border text-xs text-brand-muted font-mono">
              Presented by Class XII A (2026–2027), Galaxy English Medium School, Fudam, Diu.
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowAcknowledgment(false)}
                className="px-5 py-2.5 rounded-xl btn-primary text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* High-Definition Clear Photo Zoom Modal */}
      {selectedPhoto && (
        <Modal
          isOpen={!!selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          title={`Team Member Portrait · ${selectedPhoto.name}`}
          maxWidth="max-w-md"
        >
          <div className="p-5 sm:p-6 text-center space-y-4">
            <div className="relative mx-auto w-64 h-80 rounded-2xl overflow-hidden border-2 border-brand-primary/40 shadow-apple-lg bg-brand-surface-2">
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
                {selectedPhoto.roles.map((role, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-brand-surface border border-brand-border text-brand-primary"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="px-5 py-2.5 rounded-xl btn-primary text-xs font-semibold cursor-pointer"
              >
                Close HD View
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
