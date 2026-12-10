/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    screens: {
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        brand: {
          bg: 'var(--bg)',
          surface: 'var(--surface)',
          'surface-2': 'var(--surface-2)',
          'surface-3': 'var(--surface-3)',
          text: 'var(--text)',
          muted: 'var(--muted)',
          primary: 'var(--primary)',
          'primary-2': 'var(--primary-2)',
          accent: 'var(--accent)',
          safe: 'var(--safe)',
          danger: 'var(--danger)',
          warn: 'var(--warn)',
          border: 'var(--border)',
          'border-subtle': 'var(--border-subtle)',
        },
        apple: {
          blue: '#2997FF',
          indigo: '#5E5CE6',
          purple: '#BF5AF2',
          pink: '#FF375F',
          teal: '#64D2FF',
          green: '#30D158',
          yellow: '#FFD60A',
          orange: '#FF9F0A',
          red: '#FF453A',
          gray: '#8E8E93',
          'gray-2': '#636366',
          'gray-3': '#48484A',
          'gray-4': '#3A3A3C',
          'gray-5': '#2C2C2E',
          'gray-6': '#1C1C1E',
          dark: '#000000',
          card: '#161617',
          'card-glass': 'rgba(22, 22, 23, 0.72)',
          'border-subtle': 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(255, 255, 255, 0.2)',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"SF Pro Display"', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Space Grotesk"', 'sans-serif'],
        mono: ['"SF Mono"', '"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        'card': '28px',
        '2xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
        'pill': '9999px',
      },
      boxShadow: {
        'apple-sm': '0 2px 8px -1px rgba(0, 0, 0, 0.08), 0 1px 3px -1px rgba(0, 0, 0, 0.04)',
        'apple-md': '0 12px 32px -4px rgba(0, 0, 0, 0.16), 0 4px 12px -2px rgba(0, 0, 0, 0.06)',
        'apple-lg': '0 24px 60px -12px rgba(0, 0, 0, 0.35), 0 8px 24px -4px rgba(0, 0, 0, 0.12)',
        'apple-glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'apple-glow-blue': '0 0 40px -5px rgba(41, 151, 255, 0.35)',
        'apple-glow-teal': '0 0 40px -5px rgba(45, 212, 191, 0.3)',
        'apple-glow-green': '0 0 35px -5px rgba(48, 209, 88, 0.35)',
        'mibi-sm': '0 2px 8px -2px rgba(0, 0, 0, 0.06)',
        'mibi-md': '0 8px 24px -4px rgba(0, 0, 0, 0.08)',
        'mibi-lg': '0 20px 40px -12px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'apple-fade-in': 'appleFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        appleFadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
      }
    },
  },
  plugins: [],
}
