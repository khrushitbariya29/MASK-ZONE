import React, { useState } from 'react';
import { ArrowUp, Lock, FileText } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { Modal } from './Modal';

interface FooterProps {
  onOpenLogbook: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLogbook }) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-brand-border bg-brand-surface py-10 sm:py-12 text-brand-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          {/* Logo & Summary */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-surface-2 border border-brand-border flex items-center justify-center shrink-0">
                <svg viewBox="0 0 48 48" className="w-5 h-5" fill="none" aria-hidden="true">
                  <path
                    d="M24 4L8 10V22C8 32 15 40.5 24 44C33 40.5 40 32 40 22V10L24 4Z"
                    fill="#070B14"
                    stroke="#2DD4BF"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M14 24C14 22.8 15 22 16.2 22.2L24 23.5L31.8 22.2C33 22 34 22.8 34 24V28C34 33 29.5 37 24 37C18.5 37 14 33 14 28V24Z"
                    fill="#2DD4BF"
                  />
                </svg>
              </div>
              <span className="font-bold text-lg text-brand-text">
                Mask Zone <span className="text-brand-primary">AI</span>
              </span>
            </div>

            <p className="text-sm text-brand-muted max-w-md leading-relaxed">
              {PROJECT_DATA.classGrade} Artificial Intelligence Capstone Project (CBSE Subject Code 843),{' '}
              {PROJECT_DATA.school}.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-surface-2 border border-brand-border text-xs font-mono text-brand-primary">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>On-device inference · Zero video uploaded</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2 text-sm">
            <h4 className="font-bold text-xs font-mono uppercase tracking-wider text-brand-muted mb-3">
              Navigation
            </h4>
            <ul className="space-y-1.5">
              <li>
                <a href="#detect" className="inline-flex items-center min-h-[36px] text-brand-muted hover:text-brand-primary transition-colors">
                  Detect
                </a>
              </li>
              <li>
                <a href="#features" className="inline-flex items-center min-h-[36px] text-brand-muted hover:text-brand-primary transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="inline-flex items-center min-h-[36px] text-brand-muted hover:text-brand-primary transition-colors">
                  How it works
                </a>
              </li>
              <li>
                <a href="#tech" className="inline-flex items-center min-h-[36px] text-brand-muted hover:text-brand-primary transition-colors">
                  Technology
                </a>
              </li>
              <li>
                <a href="#about" className="inline-flex items-center min-h-[36px] text-brand-muted hover:text-brand-primary transition-colors">
                  About & Logbook
                </a>
              </li>
            </ul>
          </div>

          {/* Documentation & Privacy */}
          <div className="md:col-span-3 space-y-2 text-sm">
            <h4 className="font-bold text-xs font-mono uppercase tracking-wider text-brand-muted mb-3">
              Project Records
            </h4>
            <ul className="space-y-1.5">
              <li>
                <button
                  type="button"
                  onClick={onOpenLogbook}
                  className="inline-flex items-center gap-1.5 min-h-[36px] text-brand-primary hover:underline font-semibold cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Open Logbook PDF</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setShowPrivacyModal(true)}
                  className="inline-flex items-center min-h-[36px] text-brand-muted hover:text-brand-text underline underline-offset-4 cursor-pointer"
                >
                  Privacy Notice
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <span>
            {PROJECT_DATA.school} · Session {PROJECT_DATA.academicYear} · {PROJECT_DATA.board}
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-secondary"
            aria-label="Back to top of page"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      <Modal
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
        title="Privacy & On-Device Processing Notice"
      >
        <div className="space-y-3 text-sm text-brand-muted leading-relaxed">
          <p>
            <strong className="text-brand-text">100% On-Device Inference:</strong> Image uploads and webcam frames are analyzed inside volatile browser memory using Canvas 2D and TensorFlow.js.
          </p>
          <p>
            <strong className="text-brand-text">Zero Network Uploads:</strong> No images, video frames, biometric markers, or analytics trackers are sent to any server.
          </p>
        </div>
      </Modal>
    </footer>
  );
};
