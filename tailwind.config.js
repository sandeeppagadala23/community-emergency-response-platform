/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F2F4F7',
          dark: '#0F172A',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#1E293B',
          alt: '#F8FAFC',
          'alt-dark': '#283548',
        },
        ink: {
          DEFAULT: '#1F2937',
          dark: '#F1F5F9',
          muted: '#6B7280',
          'muted-dark': '#94A3B8',
        },
        rule: {
          DEFAULT: '#E5E7EB',
          dark: '#334155',
        },
        sidebar: {
          DEFAULT: '#101B2D',
          dark: '#0B1320',
        },
        topnav: {
          DEFAULT: '#172235',
          dark: '#111C2E',
        },
        signal: {
          DEFAULT: '#B83838',
          hover: '#A32F2F',
          light: '#FBEFED',
          'light-dark': '#402626',
        },
        action: {
          DEFAULT: '#315D9A',
          hover: '#264A7D',
          light: '#EBF1F9',
          'light-dark': '#1E324D',
        },
        ok: {
          DEFAULT: '#2E6B3F',
          light: '#EDF4EF',
          'light-dark': '#263D2E',
        },
        warn: {
          DEFAULT: '#D69E36',
          text: '#805812',
          'text-dark': '#E7C57D',
          light: '#FBF4E7',
          'light-dark': '#423821',
        },
        info: {
          DEFAULT: '#477C9B',
          'text-dark': '#A6C8DA',
          light: '#EDF3F7',
          'light-dark': '#263943',
        },
        sim: {
          DEFAULT: '#5B4B8A',
          light: '#F2EFF8',
          'light-dark': '#251E38',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Noto Sans"', 'Inter', 'Lato', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      borderRadius: {
        control: '6px',
        panel: '10px',
      },
      boxShadow: {
        overlay: '0 4px 20px rgba(28, 26, 23, 0.08)',
        modal: '0 10px 30px rgba(28, 26, 23, 0.16)',
      },
    },
  },
  plugins: [],
}
