import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Camera, Languages, FileText, Sparkles, BookOpen } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useActiveSection } from '../hooks/useActiveSection';

interface NavProps {
  currentLang: 'en' | 'gu';
  onToggleLang: () => void;
  onOpenLogbook?: () => void;
  onOpenGlossary?: () => void;
}

export const Nav: React.FC<NavProps> = ({ currentLang, onToggleLang, onOpenLogbook, onOpenGlossary }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Framer Motion smooth top scroll progress bar (Apple Blue spring)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const navLinks = [
    { id: 'home', label: currentLang === 'gu' ? 'મુખ્ય પૃષ્ઠ' : 'Home' },
    { id: 'overview', label: currentLang === 'gu' ? 'વિહંગાવલોકન' : 'Overview' },
    { id: 'problem', label: currentLang === 'gu' ? 'સમસ્યા' : 'Problem' },
    { id: 'solution', label: currentLang === 'gu' ? 'ઉકેલ' : 'Solution' },
    { id: 'data-exploration', label: currentLang === 'gu' ? 'ડેટા લેબ' : 'Data Lab' },
    { id: 'ai-modelling', label: currentLang === 'gu' ? 'મોડેલિંગ' : 'Modelling' },
    { id: 'demo', label: currentLang === 'gu' ? 'લાઈવ ડેમો' : 'Live Demo' },
    { id: 'team', label: currentLang === 'gu' ? 'ટીમ' : 'Team' },
    { id: 'timeline', label: currentLang === 'gu' ? 'સમયરેખા' : 'Timeline' },
    { id: 'documentation', label: currentLang === 'gu' ? 'દસ્તાવેજ' : 'Dossier' },
  ];

  const activeSection = useActiveSection(
    navLinks.map((l) => l.id),
    140
  );

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Animated Scroll Progress Bar (Apple Spring-driven) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-apple-blue via-apple-teal to-apple-indigo z-50 origin-left shadow-sm"
        style={{ scaleX }}
      />

      {/* Floating Apple Glass Navigation */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-40 bg-surface/80 dark:bg-black/75 backdrop-blur-2xl border-b border-border/80 dark:border-white/[0.08] transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.12)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
          {/* Logo brand mark */}
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3 text-left focus-visible:ring-2 focus-visible:ring-apple-blue rounded-xl p-1 cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-apple-blue via-blue-600 to-apple-indigo flex items-center justify-center p-0.5 shadow-apple-sm">
              <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
                <path
                  d="M24 4L8 10V22C8 32 15 40.5 24 44C33 40.5 40 32 40 22V10L24 4Z"
                  fill="#000000"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <circle cx="18" cy="18" r="2.2" fill="#2997FF" />
                <circle cx="30" cy="18" r="2.2" fill="#2997FF" />
                <path
                  d="M14 24C14 22.8 15 22 16.2 22.2L24 23.5L31.8 22.2C33 22 34 22.8 34 24V28C34 33 29.5 37 24 37C18.5 37 14 33 14 28V24Z"
                  fill="#2997FF"
                />
              </svg>
              {/* Micro Live Dot */}
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-apple-green border-2 border-black animate-pulse" />
            </div>
            <div>
              <div className="font-heading font-bold text-base sm:text-lg tracking-tight text-brand-text flex items-center gap-1.5">
                Mask Zone <span className="text-[10px] px-2 py-0.5 rounded-full bg-apple-blue/10 text-apple-blue font-mono font-bold border border-apple-blue/30">AI</span>
              </div>
              <div className="text-[10px] sm:text-[11px] text-brand-muted hidden sm:block font-mono tracking-tight">
                Galaxy English Medium School · Diu
              </div>
            </div>
          </button>

          {/* Desktop Nav Items with Sliding layoutId Active Pill */}
          <nav className="hidden lg:flex items-center gap-1 p-1 bg-white/[0.04] dark:bg-white/[0.05] border border-black/10 dark:border-white/[0.08] rounded-full shadow-inner relative backdrop-blur-xl" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer z-10 ${
                    isActive
                      ? 'text-black dark:text-black font-semibold'
                      : 'text-brand-muted hover:text-brand-text'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-white text-black rounded-full shadow-apple-sm -z-10"
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action buttons on right */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Bilingual toggle button */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={onToggleLang}
              className="p-2 rounded-full border border-brand-border bg-white/[0.05] text-brand-text hover:text-apple-blue hover:border-apple-blue/40 transition-colors text-xs font-mono font-medium flex items-center gap-1 cursor-pointer shadow-apple-sm backdrop-blur-md"
              title="Toggle language English / Gujarati"
              aria-label="Toggle language"
            >
              <Languages className="w-4 h-4 text-brand-muted" />
              <span className="hidden sm:inline uppercase text-[11px] font-bold">{currentLang}</span>
            </motion.button>

            {/* Theme toggle */}
            <ThemeToggle />

            {/* Glossary Button */}
            {onOpenGlossary && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onOpenGlossary}
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-apple-teal/30 bg-apple-teal/10 hover:bg-apple-teal/20 text-apple-teal text-xs font-semibold cursor-pointer transition-all shadow-sm backdrop-blur-md"
                title="Open CBSE Project AI Glossary"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Glossary</span>
              </motion.button>
            )}

            {/* Logbook PDF Button */}
            {onOpenLogbook && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onOpenLogbook}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-apple-blue/35 bg-apple-blue/10 hover:bg-apple-blue/20 text-apple-blue text-xs font-semibold cursor-pointer transition-all shadow-sm backdrop-blur-md"
                title="View & Print Official CBSE Capstone Logbook"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Logbook PDF</span>
              </motion.button>
            )}

            {/* Apple Primary CTA button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => scrollTo('demo')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-primary text-xs font-semibold cursor-pointer shadow-apple-md"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{currentLang === 'gu' ? 'લાઈવ ડેમો જુઓ' : 'Try Live Demo'}</span>
            </motion.button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full border border-brand-border bg-white/[0.05] text-brand-text hover:text-apple-blue transition-colors cursor-pointer backdrop-blur-md"
              aria-label="Open mobile navigation"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu with AnimatePresence */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 lg:hidden bg-black/95 backdrop-blur-2xl flex flex-col p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-apple-blue" />
                <span className="font-heading font-bold text-base text-white">Mask Zone AI</span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-full border border-white/10 text-white cursor-pointer"
                aria-label="Close mobile navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 py-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className={`text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                      isActive
                        ? 'bg-white text-black shadow-apple-sm'
                        : 'text-neutral-300 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="font-mono text-xs">● ACTIVE</span>}
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto pt-4 border-t border-white/10 space-y-3">
              {onOpenGlossary && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenGlossary();
                  }}
                  className="w-full py-3 rounded-full border border-apple-teal/40 bg-apple-teal/10 text-apple-teal text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Project AI Glossary</span>
                </button>
              )}
              {onOpenLogbook && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenLogbook();
                  }}
                  className="w-full py-3 rounded-full border border-apple-blue/40 bg-apple-blue/10 text-apple-blue text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
                >
                  <FileText className="w-4 h-4" />
                  <span>Official CBSE Logbook PDF</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => scrollTo('demo')}
                className="w-full py-3 rounded-full btn-primary text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-apple-md"
              >
                <Camera className="w-4 h-4" />
                <span>Launch Live Camera Detector</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
