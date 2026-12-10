import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Camera, Languages, FileText, BookOpen } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useActiveSection } from '../hooks/useActiveSection';

interface NavProps {
  currentLang: 'en' | 'gu';
  onToggleLang: () => void;
  onOpenLogbook?: () => void;
  onOpenGlossary?: () => void;
}

export const Nav: React.FC<NavProps> = ({
  currentLang,
  onToggleLang,
  onOpenLogbook,
  onOpenGlossary,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const lastScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { id: 'home', label: currentLang === 'gu' ? 'મુખ્ય' : 'Home' },
    { id: 'demo', label: currentLang === 'gu' ? 'ડિટેક્ટર' : 'Detector' },
    { id: 'overview', label: currentLang === 'gu' ? 'વિગત' : 'Overview' },
    { id: 'ai-modelling', label: currentLang === 'gu' ? 'મોડેલ' : 'Architecture' },
    { id: 'testing', label: currentLang === 'gu' ? 'પરીક્ષણ' : 'Testing' },
    { id: 'team', label: currentLang === 'gu' ? 'ટીમ' : 'Team' },
  ];

  const activeSection = useActiveSection(
    navLinks.map((l) => l.id),
    150
  );

  // Scroll behavior: gains shadow/glass polish after scrolling; hides on scroll down, shows on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 16);

      if (isMobileMenuOpen || currentY < 96) {
        setIsHidden(false);
      } else if (currentY > lastScrollY.current + 10) {
        setIsHidden(true);
      } else if (currentY < lastScrollY.current - 10) {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileMenuOpen]);

  // Accessible mobile glass sheet focus trap + Esc handler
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

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <header
          className={`max-w-7xl mx-auto rounded-full px-3 sm:px-5 h-16 flex items-center justify-between gap-2 transition-all duration-300 ${
            isScrolled ? 'glass-strong shadow-mibi-md' : 'glass'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="inline-flex items-center gap-2.5 min-h-[44px] px-1.5 rounded-full text-brand-text hover:opacity-90 transition-opacity shrink-0"
          >
            <div className="w-8 h-8 rounded-full bg-brand-surface-2 border border-brand-border flex items-center justify-center shrink-0">
              <svg viewBox="0 0 48 48" className="w-5 h-5" fill="none" aria-hidden="true">
                <path
                  d="M24 4L8 10V22C8 32 15 40.5 24 44C33 40.5 40 32 40 22V10L24 4Z"
                  fill="#0D0F14"
                  stroke="#2997FF"
                  strokeWidth="2.5"
                />
                <circle cx="18" cy="18" r="2.2" fill="#2997FF" />
                <circle cx="30" cy="18" r="2.2" fill="#2997FF" />
                <path
                  d="M14 24C14 22.8 15 22 16.2 22.2L24 23.5L31.8 22.2C33 22 34 22.8 34 24V28C34 33 29.5 37 24 37C18.5 37 14 33 14 28V24Z"
                  fill="#2997FF"
                />
              </svg>
            </div>
            <span className="font-bold text-sm sm:text-base tracking-tight whitespace-nowrap">
              Mask Zone <span className="text-brand-primary">AI</span>
            </span>
          </a>

          {/* Desktop Links with Framer Motion Sliding Pill Indicator */}
          <nav className="hidden lg:flex items-center gap-0.5 p-1 rounded-full glass-subtle" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative min-h-[44px] px-3.5 rounded-full inline-flex items-center text-xs font-medium transition-colors whitespace-nowrap z-10 ${
                    isActive ? 'text-white dark:text-[#070B14] font-semibold' : 'text-brand-muted hover:text-brand-text'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-primary -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="btn-icon px-2.5 gap-1 text-xs font-mono font-semibold"
              aria-label={currentLang === 'en' ? 'Switch language to Gujarati' : 'Switch language to English'}
              title="Toggle English / Gujarati"
            >
              <Languages className="w-4 h-4 text-brand-muted" aria-hidden="true" />
              <span className="uppercase">{currentLang}</span>
            </button>

            <ThemeToggle />

            {onOpenGlossary && (
              <button
                type="button"
                onClick={onOpenGlossary}
                className="hidden xl:inline-flex btn-icon"
                aria-label="Open AI Glossary"
                title="AI Glossary"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            {onOpenLogbook && (
              <button
                type="button"
                onClick={onOpenLogbook}
                className="hidden md:inline-flex btn-secondary whitespace-nowrap"
                title="Official CBSE Logbook PDF"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Logbook</span>
              </button>
            )}

            <a
              href="#demo"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('demo');
              }}
              className="hidden sm:inline-flex btn-primary whitespace-nowrap"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{currentLang === 'gu' ? 'ડિટેક્ટર અજમાવો' : 'Try the detector'}</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden btn-icon"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-glass-menu"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </header>
      </div>

      {/* Full-Screen Frosted Glass Mobile Sheet (focus-trapped, closes on Esc & outside tap) */}
      {isMobileMenuOpen && (
        <div
          id="mobile-glass-menu"
          className="fixed inset-0 z-50 lg:hidden bg-black/45 backdrop-blur-sm flex justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsMobileMenuOpen(false);
            }
          }}
        >
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="w-full max-w-sm h-full glass-strong p-6 flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-brand-border">
              <span className="font-bold text-base text-brand-text">
                Mask Zone <span className="text-brand-primary">AI</span>
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-icon"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-1.5 py-6" aria-label="Mobile sections">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className={`min-h-[44px] px-4 rounded-2xl text-sm font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-brand-primary text-white dark:text-[#070B14] font-semibold'
                        : 'text-brand-text hover:bg-brand-surface-2'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-auto pt-4 border-t border-brand-border space-y-2.5">
              {onOpenGlossary && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenGlossary();
                  }}
                  className="w-full btn-secondary"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>AI Glossary</span>
                </button>
              )}
              {onOpenLogbook && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenLogbook();
                  }}
                  className="w-full btn-secondary"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Official Logbook PDF</span>
                </button>
              )}
              <a
                href="#demo"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('demo');
                }}
                className="w-full btn-primary"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>{currentLang === 'gu' ? 'ડિટેક્ટર અજમાવો' : 'Try the detector'}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
