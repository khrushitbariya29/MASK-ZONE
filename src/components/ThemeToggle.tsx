import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('fmd_theme');
      if (saved) return saved === 'dark';
      return true; // Default dark (#070B14) matching initial HTML class
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      const root = document.documentElement;
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (isDark) {
        root.classList.add('dark');
        localStorage.setItem('fmd_theme', 'dark');
        if (metaTheme) metaTheme.setAttribute('content', '#070B14');
      } else {
        root.classList.remove('dark');
        localStorage.setItem('fmd_theme', 'light');
        if (metaTheme) metaTheme.setAttribute('content', '#F6F8FC');
      }
    } catch {
      // Storage blocked or private mode
    }
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark(!isDark)}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-brand-text hover:border-brand-primary transition-colors cursor-pointer"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-brand-primary" aria-hidden="true" />
      )}
    </button>
  );
};
