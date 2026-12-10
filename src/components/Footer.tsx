import React, { useState } from 'react';
import { ArrowUp, ShieldCheck, Lock, FileText, BookOpen, Github, MapPin } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { Modal } from './Modal';
import { MagneticButton } from './MotionPrimitives';

interface FooterProps {
  onOpenLogbook?: () => void;
  onOpenGlossary?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLogbook, onOpenGlossary }) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { href: '#home', label: 'Home' },
    { href: '#demo', label: 'Live Demo' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#logbook', label: 'Project Logbook' },
    { href: '#tech', label: 'Model & Tech' },
    { href: '#features', label: 'Features' },
    { href: '#impact', label: 'Use Cases' },
    { href: '#team', label: 'Team & School' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <footer className="border-t border-white/10 glass-subtle rounded-none py-14 md:py-16 text-brand-text">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start mb-10">
          {/* Brand & School Address */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00E5FF] via-[#2979FF] to-[#7C4DFF] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#070B14] stroke-[2.2]" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-2 font-heading font-bold text-xl">
                <span>Mask Zone</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-brand-cyan/15 text-brand-cyan font-mono border border-brand-cyan/30">
                  AI
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-brand-muted max-w-md leading-relaxed">
              See Safety. In Real Time. Live in-browser face mask detection and AI Capstone Project Logbook by Class XII A under CBSE Subject Code 843.
            </p>

            <div className="flex items-start gap-2 text-xs text-brand-muted font-mono">
              <MapPin className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" aria-hidden="true" />
              <span>{PROJECT_DATA.school} · Academic Session {PROJECT_DATA.academicYear}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle text-xs font-mono text-brand-ok">
              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>100% On-Device Inference · Zero Cloud Storage</span>
            </div>
          </div>

          {/* Quick Section Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-text">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-mono text-brand-muted">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-brand-cyan transition-colors inline-block py-0.5">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Magnetic Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-text">
              Resources &amp; Repository
            </h4>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://github.com/khrushitbariya29/MASK-ZONE"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
                aria-label="Open GitHub Repository"
                title="GitHub Repository"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              {onOpenLogbook && (
                <MagneticButton
                  type="button"
                  onClick={onOpenLogbook}
                  className="btn-icon"
                  aria-label="Open Official Logbook"
                  title="Capstone Logbook"
                >
                  <FileText className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                </MagneticButton>
              )}
              {onOpenGlossary && (
                <MagneticButton
                  type="button"
                  onClick={onOpenGlossary}
                  className="btn-icon"
                  aria-label="Open AI Glossary"
                  title="AI Glossary"
                >
                  <BookOpen className="w-4 h-4 text-brand-violet" aria-hidden="true" />
                </MagneticButton>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Privacy + Back to Top */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <span>© 2026–2027 Class XII A · Galaxy English Medium School, Fudam, Diu</span>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="min-h-[44px] px-2 hover:text-brand-text transition-colors cursor-pointer underline underline-offset-4"
            >
              Privacy Notice
            </button>
            <MagneticButton
              type="button"
              onClick={scrollToTop}
              className="btn-secondary text-xs font-sans"
              aria-label="Back to top of page"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      <Modal
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
        title="Privacy & Data Protection Declaration"
      >
        <div className="space-y-4 text-sm text-brand-muted leading-relaxed">
          <p>
            <strong className="text-brand-text font-semibold">100% Client-Side Video Processing:</strong> Mask Zone AI executes directly in your browser using HTML5 Canvas &amp; WebGL. All frame analysis occurs strictly in ephemeral client memory.
          </p>
          <p>
            <strong className="text-brand-text font-semibold">Zero Image Persistence:</strong> No webcam footage, snapshots, or facial biometric templates are uploaded or stored on any external server.
          </p>
          <p>
            <strong className="text-brand-text font-semibold">CBSE Capstone Compliance:</strong> Engineered by Class XII A, Galaxy English Medium School, Fudam, Diu under CBSE Subject Code 843 responsible AI guidelines.
          </p>
        </div>
      </Modal>
    </footer>
  );
};
