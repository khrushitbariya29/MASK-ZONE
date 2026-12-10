import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ShieldCheck, Lock, FileText, BookOpen } from 'lucide-react';
import { PROJECT_DATA } from '../content/projectData';
import { Modal } from './Modal';

interface FooterProps {
  onOpenLogbook?: () => void;
  onOpenGlossary?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLogbook, onOpenGlossary }) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border)] glass-subtle rounded-none py-12 md:py-16 text-brand-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start mb-10"
        >
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-primary-2 flex items-center justify-center p-0.5 shadow-apple-sm">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div className="flex items-center gap-2 font-heading font-bold text-xl text-brand-text">
                <span>Mask Zone</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-brand-primary/10 text-brand-primary font-mono border border-brand-primary/30 font-semibold">
                  AI
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-brand-muted max-w-md leading-relaxed font-sans">
              An AI Capstone Project by the students of Class XII A, {PROJECT_DATA.school}. Engineered for contactless campus health surveillance under CBSE Subject Code 843 guidelines.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-surface-2/60 border border-brand-border text-xs font-mono text-brand-primary">
              <Lock className="w-3.5 h-3.5" />
              <span>100% On-Device Inference · Zero Cloud Storage</span>
            </div>
          </div>

          {/* Quick Links Column 1 */}
          <div className="md:col-span-3 space-y-2 text-xs font-mono">
            <h4 className="font-bold text-brand-text uppercase tracking-wider mb-3.5">
              Project Chapters
            </h4>
            <ul className="space-y-2 text-brand-muted">
              <li>
                <a href="#overview" className="hover:text-brand-primary transition-colors">
                  01 · Academic Overview
                </a>
              </li>
              <li>
                <a href="#problem" className="hover:text-brand-primary transition-colors">
                  02 · Problem Scoping (4Ws)
                </a>
              </li>
              <li>
                <a href="#users" className="hover:text-brand-primary transition-colors">
                  03 · Stakeholder Empathy
                </a>
              </li>
              <li>
                <a href="#solution" className="hover:text-brand-primary transition-colors">
                  04 · Brainstorming & Selection
                </a>
              </li>
              <li>
                <a href="#data-exploration" className="hover:text-brand-primary transition-colors">
                  06 · Data Lab & Analysis
                </a>
              </li>
              <li>
                <a href="#ai-modelling" className="hover:text-brand-primary transition-colors">
                  07 · AI Neural Architecture
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Column 2 */}
          <div className="md:col-span-4 space-y-2 text-xs font-mono">
            <h4 className="font-bold text-brand-text uppercase tracking-wider mb-3.5">
              Verification & Evaluator Tools
            </h4>
            <ul className="space-y-2 text-brand-muted">
              <li>
                <a href="#model-evaluation" className="hover:text-brand-primary transition-colors">
                  08 · Confusion Matrix & Evaluation
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-brand-primary transition-colors">
                  09 · Live In-Browser Demo
                </a>
              </li>
              <li>
                <a href="#ethics-sdg" className="hover:text-brand-primary transition-colors">
                  10 · AI Ethics & UN SDGs
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-brand-primary transition-colors">
                  12 · Capstone Team & Mentors
                </a>
              </li>
              <li>
                <a href="#documentation" className="hover:text-brand-primary transition-colors">
                  14 · Official Video & Dossier
                </a>
              </li>
              {onOpenLogbook && (
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenLogbook}
                    className="min-h-[44px] py-1 text-left text-brand-primary hover:underline transition-colors flex items-center gap-1.5 cursor-pointer font-semibold rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Official Capstone Logbook (PDF)</span>
                  </button>
                </li>
              )}
              {onOpenGlossary && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenGlossary}
                    className="min-h-[44px] py-1 text-left text-[var(--accent-2)] hover:underline transition-colors flex items-center gap-1.5 cursor-pointer font-semibold rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Project AI Glossary for Evaluators</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

        </motion.div>

        {/* Academic Credentials & Back to Top */}
        <div className="border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <div>
            <span>CBSE Subject Code 843 · Session 2026–2027 · {PROJECT_DATA.school}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="min-h-[44px] px-2 hover:text-brand-text transition-colors cursor-pointer underline underline-offset-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Privacy Declaration
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="btn-secondary text-xs font-sans"
              aria-label="Back to top of page"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <Modal
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
        title="Privacy & Data Protection Declaration"
      >
        <div className="space-y-4 text-sm text-brand-muted leading-relaxed font-sans">
          <p>
            <strong className="text-brand-text font-semibold">100% Client-Side Video Processing:</strong> The Mask Zone AI live detection system runs in-browser utilizing client hardware acceleration. All frame analysis occurs directly in volatile memory.
          </p>
          <p>
            <strong className="text-brand-text font-semibold">Zero Image Persistence:</strong> No facial photographs, video streams, or biometric templates are stored, recorded, cached on physical disks, or transmitted to any external server.
          </p>
          <p>
            <strong className="text-brand-text font-semibold">Academic Compliance:</strong> Designed strictly in alignment with the CBSE Class XII Artificial Intelligence Capstone guidelines and the Indian Digital Personal Data Protection Act (DPDPA).
          </p>
        </div>
      </Modal>
    </footer>
  );
};
