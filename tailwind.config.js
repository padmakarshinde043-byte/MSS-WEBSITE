/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
        },
        navy: {
          DEFAULT: '#0f172a',
          deep: '#0b1220',
          slate: '#1e293b',
          light: '#334155',
          soft: '#1e293b',
        },
        orange: {
          DEFAULT: '#ea580c',
          brand: '#ea580c',
          vivid: '#f97316',
          light: '#fff7ed',
        },
        gold: {
          DEFAULT: '#d97706',
          light: '#f59e0b',
        },
        paper: {
          DEFAULT: '#fffbf5',
          alt: '#f8f2e8',
          card: '#ffffff',
        },
        ink: '#0f172a',
        line: '#e8dfd3',
      },
      fontFamily: {
        devanagari: ['"Noto Sans Devanagari"', '"Poppins"', 'sans-serif'],
        serifDevanagari: ['"Noto Serif Devanagari"', '"Noto Sans Devanagari"', 'serif'],
        poppins: ['"Poppins"', '"Noto Sans Devanagari"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
