import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Camera, FileText, BookOpen, ShieldCheck } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { MagneticButton } from './MotionPrimitives';

interface NavProps {
  currentLang: 'en' | 'gu';
  onToggleLang: () => void;
  onOpenLogbook?: () => void;
  onOpenGlossary?: () => void;
}

export const Nav: React.FC<NavProps> = ({
  onOpenLogbook,
  onOpenGlossary,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const lastScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'demo', label: 'Live Demo' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'logbook', label: 'Logbook' },
    { id: 'tech', label: 'Tech' },
    { id: 'team', label: 'Team' },
    { id: 'faq', label: 'FAQ' },
  ];

  const activeSection = useActiveSection(
    navLinks.map((l) => l.id),
    150
  );

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(1, Math.max(0, currentY / maxScroll)));
      setIsScrolled(currentY > 24);

      if (isMobileMenuOpen || currentY < 100) {
        setIsHidden(false);
      } else if (currentY > lastScrollY.current + 12) {
        setIsHidden(true);
      } else if (currentY < lastScrollY.current - 12) {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileMenuOpen]);

  // Focus trap + Esc for mobile menu
  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const prevFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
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
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-white/5"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left transition-transform duration-75"
          style={{
            transform: `scaleX(${scrollProgress})`,
            background: 'var(--grad)',
            boxShadow: '0 0 12px rgba(0, 229, 255, 0.7)',
          }}
        />
      </div>

      {/* Floating VisionOS Glass Pill Navbar */}
      <header
        className={`fixed top-3 left-0 right-0 z-50 px-3 sm:px-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isHidden ? '-translate-y-[140%]' : 'translate-y-0'
        }`}
      >
        <div
          className={`mx-auto rounded-full transition-all duration-300 ${
            isScrolled
              ? 'max-w-[1080px] glass-strong py-1.5 px-3 sm:px-4 shadow-[0_16px_48px_rgba(0,0,0,0.5)]'
              : 'max-w-[1240px] liquid-glass py-2 px-3 sm:px-5'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="flex items-center gap-2.5 group shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan py-1 pr-2"
            >
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#00E5FF] via-[#2979FF] to-[#7C4DFF] flex items-center justify-center shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-transform duration-200 group-hover:scale-105">
                <ShieldCheck className="w-5 h-5 text-[#070B14] stroke-[2.2]" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-bold text-sm sm:text-base tracking-tight text-brand-text whitespace-nowrap">
                  Mask Zone
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30 font-semibold">
                  AI
                </span>
              </div>
            </a>

            {/* Desktop Center Navigation with Sliding Pill Indicator */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-0.5 bg-white/[0.04] border border-white/[0.08] rounded-full p-1"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative min-h-[36px] px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-brand-text font-semibold'
                        : 'text-brand-muted hover:text-brand-text'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/[0.12] border border-white/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Utility Icons + Try Live CTA */}
            <div className="flex items-center gap-1.5 shrink-0">
              {onOpenGlossary && (
                <button
                  type="button"
                  onClick={onOpenGlossary}
                  className="hidden xl:inline-flex btn-icon !rounded-full !min-w-[40px] !min-h-[40px]"
                  title="AI Glossary"
                  aria-label="Open AI Glossary"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              {onOpenLogbook && (
                <button
                  type="button"
                  onClick={onOpenLogbook}
                  className="hidden xl:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-medium text-brand-text transition-colors cursor-pointer"
                  aria-label="Open official CBSE project logbook"
                >
                  <FileText className="w-3.5 h-3.5 text-brand-cyan" aria-hidden="true" />
                  <span>Logbook PDF</span>
                </button>
              )}

              <MagneticButton
                type="button"
                onClick={() => scrollToSection('demo')}
                className="btn-primary !rounded-full !px-4 sm:!px-5 !text-xs sm:!text-sm"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Try Live</span>
              </MagneticButton>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden btn-icon !rounded-full"
                aria-label="Open navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Frosted Glass Mobile Navigation Sheet */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[120] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div
              className="fixed inset-0 bg-black/65 backdrop-blur-md"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              id="mobile-nav-drawer"
              ref={drawerRef}
              initial={{ opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 m-3 sm:m-6 rounded-[28px] glass-strong p-5 sm:p-6 flex flex-col max-h-[calc(100dvh-24px)] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-heading font-bold text-base text-brand-text flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-brand-cyan" />
                  Mask Zone AI
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-icon !rounded-full"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation Links" className="py-4 flex flex-col gap-1.5">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.25 }}
                      onClick={() => scrollToSection(link.id)}
                      className={`w-full min-h-[46px] flex items-center justify-between px-4 py-2.5 rounded-2xl text-left text-base font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30 font-semibold'
                          : 'text-brand-text hover:bg-white/[0.06] border border-transparent'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-mono text-brand-muted">0{idx}</span>
                    </motion.button>
                  );
                })}
              </nav>

              <div className="pt-4 mt-auto border-t border-white/10 grid grid-cols-1 xs:grid-cols-2 gap-2.5">
                {onOpenLogbook && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenLogbook();
                    }}
                    className="btn-secondary w-full"
                  >
                    <FileText className="w-4 h-4 text-brand-cyan" aria-hidden="true" />
                    <span>Logbook PDF</span>
                  </button>
                )}
                {onOpenGlossary && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenGlossary();
                    }}
                    className="btn-secondary w-full"
                  >
                    <BookOpen className="w-4 h-4 text-brand-violet" aria-hidden="true" />
                    <span>AI Glossary</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => scrollToSection('demo')}
                  className="btn-primary w-full xs:col-span-2"
                >
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  <span>Start Live Detection</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
