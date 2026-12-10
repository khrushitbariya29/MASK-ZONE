import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'dark' || attr === 'light') return attr === 'dark';
      const saved = localStorage.getItem('fmd_theme');
      if (saved === 'dark' || saved === 'light') return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      const theme = isDark ? 'dark' : 'light';
      const root = document.documentElement;
      root.setAttribute('data-theme', theme);
      root.style.colorScheme = theme;
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      localStorage.setItem('fmd_theme', theme);
    } catch {
      // Storage unavailable
    }
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark((prev) => !prev)}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="relative inline-flex items-center w-[68px] min-h-[44px] p-1 rounded-full glass-subtle border border-brand-border hover:border-brand-primary/50 transition-colors cursor-pointer shrink-0"
    >
      {/* Background icons */}
      <span className="flex items-center justify-between w-full px-1.5 pointer-events-none">
        <Sun
          className={`w-3.5 h-3.5 transition-opacity duration-200 ${
            isDark ? 'text-brand-muted opacity-60' : 'text-amber-500 opacity-0'
          }`}
          aria-hidden="true"
        />
        <Moon
          className={`w-3.5 h-3.5 transition-opacity duration-200 ${
            isDark ? 'text-brand-primary opacity-0' : 'text-brand-muted opacity-60'
          }`}
          aria-hidden="true"
        />
      </span>

      {/* Animated sliding thumb */}
      <span
        className={`absolute left-1 w-7 h-7 rounded-full flex items-center justify-center shadow-mibi-sm transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark
            ? 'translate-x-7 bg-brand-primary text-[#070B14]'
            : 'translate-x-0 bg-brand-surface text-amber-500 border border-brand-border'
        }`}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        )}
      </span>
    </button>
  );
};
