/** @type {import('tailwindcss').Config} */
const colors = {
  primary: {
    50: '#E6EBF5',
    100: '#CCD7EB',
    200: '#99AFD7',
    300: '#6687C3',
    400: '#335FAF',
    500: '#00379B',
    600: '#002C7C',
    700: '#00215D',
    800: '#00163E',
    900: '#000B1F'
  },
  secondary: {
    50: '#E6F7F7',
    100: '#CCEFEF',
    200: '#99DFDF',
    300: '#66CFCF',
    400: '#33BFBF',
    500: '#00AFAF',
    600: '#008C8C',
    700: '#006969',
    800: '#004646',
    900: '#002323'
  },
  success: { 500: '#059669', 600: '#047857', 700: '#065F46' },
  warning: { 500: '#D97706', 600: '#B45309', 700: '#92400E' },
  error: { 500: '#DC2626', 600: '#B91C1C', 700: '#991B1B' },
  info: { 500: '#2563EB', 600: '#1D4ED8', 700: '#1E40AF' },
  neutral: {
    0: '#FFFFFF',
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
    950: '#020617'
  },
  categories: {
    fiction: '#7C3AED',
    nonfiction: '#2563EB',
    science: '#0891B2',
    history: '#D97706',
    biography: '#DB2777',
    reference: '#64748B',
    children: '#F59E0B',
    technical: '#059669'
  }
};

module.exports = {
  content: [
    './apps/**/*.{ts,tsx,js,jsx}',
    './packages/**/*.{ts,tsx,js,jsx}',
    './pages/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}'
  ],
  darkMode: ['class'],
  theme: {
    colors,
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'ui-monospace', 'monospace'],
        display: ['Inter', 'sans-serif']
      },
      fontSize: {
        xs: ['0.625rem', { lineHeight: '1rem' }],
        sm: ['0.75rem', { lineHeight: '1.25rem' }],
        base: ['0.875rem', { lineHeight: '1.5rem' }],
        lg: ['1rem', { lineHeight: '1.75rem' }],
        xl: ['1.125rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.25rem', { lineHeight: '2rem' }],
        '3xl': ['1.5rem', { lineHeight: '2.25rem' }],
        '4xl': ['2rem', { lineHeight: '2.5rem' }],
        '5xl': ['2.5rem', { lineHeight: '3rem' }],
        '6xl': ['3rem', { lineHeight: '3.5rem' }]
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800'
      },
      spacing: {
        0: '0',
        1: '0.25rem',
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        5: '1.25rem',
        6: '1.5rem',
        8: '2rem',
        10: '2.5rem',
        12: '3rem',
        16: '4rem',
        20: '5rem',
        24: '6rem',
        32: '8rem'
      },
      borderRadius: {
        none: '0',
        sm: '0.125rem',
        DEFAULT: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        full: '9999px'
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.10)',
        DEFAULT: '0 2px 4px 0 rgba(0, 0, 0, 0.12)',
        md: '0 4px 8px 0 rgba(0, 0, 0, 0.15)',
        lg: '0 8px 16px 0 rgba(0, 0, 0, 0.18)',
        xl: '0 12px 24px 0 rgba(0, 0, 0, 0.20)',
        '2xl': '0 16px 32px 0 rgba(0, 0, 0, 0.24)',
        inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.10)',
        none: 'none'
      }
    }
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')]
};
