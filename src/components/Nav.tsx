import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Camera, Languages } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useActiveSection } from '../hooks/useActiveSection';

interface NavProps {
  currentLang: 'en' | 'gu';
  onToggleLang: () => void;
}

export const Nav: React.FC<NavProps> = ({ currentLang, onToggleLang }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { id: 'detect', label: currentLang === 'gu' ? 'તપાસો' : 'Detect' },
    { id: 'features', label: currentLang === 'gu' ? 'વિશેષતાઓ' : 'Features' },
    { id: 'how-it-works', label: currentLang === 'gu' ? 'કાર્યપદ્ધતિ' : 'How it works' },
    { id: 'tech', label: currentLang === 'gu' ? 'ટેકનોલોજી' : 'Tech' },
    { id: 'about', label: currentLang === 'gu' ? 'પ્રોજેક્ટ' : 'About' },
  ];

  const activeSection = useActiveSection(
    ['home', ...navLinks.map((l) => l.id)],
    120
  );

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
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
      <header className="sticky top-0 z-40 w-full bg-brand-bg/90 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="inline-flex items-center gap-2.5 min-h-[44px] rounded-xl px-1 text-brand-text hover:opacity-90 transition-opacity"
          >
            <div className="w-9 h-9 rounded-xl bg-brand-surface-2 border border-brand-border flex items-center justify-center shrink-0">
              <svg viewBox="0 0 48 48" className="w-6 h-6" fill="none" aria-hidden="true">
                <path
                  d="M24 4L8 10V22C8 32 15 40.5 24 44C33 40.5 40 32 40 22V10L24 4Z"
                  fill="#070B14"
                  stroke="#2DD4BF"
                  strokeWidth="2.5"
                />
                <circle cx="18" cy="18" r="2.2" fill="#2DD4BF" />
                <circle cx="30" cy="18" r="2.2" fill="#2DD4BF" />
                <path
                  d="M14 24C14 22.8 15 22 16.2 22.2L24 23.5L31.8 22.2C33 22 34 22.8 34 24V28C34 33 29.5 37 24 37C18.5 37 14 33 14 28V24Z"
                  fill="#2DD4BF"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="font-bold text-base tracking-tight text-brand-text block">
                Mask Zone <span className="text-brand-primary">AI</span>
              </span>
              <span className="text-[11px] text-brand-muted hidden sm:block">
                On-Device Vision
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (5 clean links, lg+ to prevent 768px crowding) */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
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
                  className={`min-h-[44px] inline-flex items-center px-3.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-surface-2 text-brand-primary font-semibold'
                      : 'text-brand-muted hover:text-brand-text hover:bg-brand-surface-2/50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Language, Theme, Primary CTA */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="min-w-[44px] min-h-[44px] px-2.5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:border-brand-primary transition-colors text-xs font-mono font-semibold cursor-pointer"
              aria-label={currentLang === 'en' ? 'Switch language to Gujarati' : 'Switch language to English'}
              title="Toggle English / Gujarati"
            >
              <Languages className="w-4 h-4 text-brand-muted" aria-hidden="true" />
              <span className="uppercase">{currentLang}</span>
            </button>

            <ThemeToggle />

            <a
              href="#detect"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('detect');
              }}
              className="hidden sm:inline-flex btn-primary whitespace-nowrap"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{currentLang === 'gu' ? 'તપાસ શરૂ કરો' : 'Try Detection'}</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:border-brand-primary transition-colors cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-50 lg:hidden bg-brand-bg/95 backdrop-blur-md flex flex-col p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between pb-4 border-b border-brand-border">
            <span className="font-bold text-lg text-brand-text">
              Mask Zone <span className="text-brand-primary">AI</span>
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-brand-text cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-2 py-6" aria-label="Mobile sections">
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
                  className={`min-h-[48px] px-4 rounded-xl text-base font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-brand-primary text-brand-on-primary font-semibold'
                      : 'text-brand-text hover:bg-brand-surface-2'
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 border-t border-brand-border">
            <a
              href="#detect"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('detect');
              }}
              className="w-full btn-primary"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{currentLang === 'gu' ? 'તપાસ શરૂ કરો' : 'Try Detection'}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
