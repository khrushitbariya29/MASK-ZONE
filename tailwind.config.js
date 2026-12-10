/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    screens: {
      'xs': '360px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        brand: {
          bg: 'var(--background)',
          surface: 'var(--surface)',
          'surface-2': 'var(--surface-elevated)',
          'surface-3': 'var(--surface-solid)',
          text: 'var(--text-primary)',
          muted: 'var(--text-secondary)',
          primary: 'var(--accent)',
          'primary-2': 'var(--accent-2)',
          accent: 'var(--accent)',
          safe: 'var(--success)',
          danger: 'var(--danger)',
          warn: 'var(--warning)',
          border: 'var(--border)',
          'border-subtle': 'var(--border)',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Segoe UI"', 'sans-serif'],
        heading: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"Segoe UI"', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      borderRadius: {
        'sm-ui': 'var(--radius-sm)',
        'md-ui': 'var(--radius-md)',
        'lg-ui': 'var(--radius-lg)',
        'xl-ui': 'var(--radius-xl)',
      },
      boxShadow: {
        'mibi-sm': 'var(--shadow-sm)',
        'mibi-md': 'var(--shadow-md)',
        'mibi-lg': 'var(--shadow-lg)',
        'glow-teal': '0 8px 24px -4px rgba(0, 113, 227, 0.28)',
        'glow-safe': '0 8px 24px -4px rgba(48, 209, 88, 0.28)',
        'glow-danger': '0 8px 24px -4px rgba(255, 69, 58, 0.28)',
      },
    },
  },
  plugins: [],
};
