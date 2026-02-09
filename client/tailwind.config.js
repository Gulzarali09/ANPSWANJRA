/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0b8f65',
        accent: '#d4af37',
      },
      boxShadow: {
        glow: '0 0 40px rgba(11, 143, 101, 0.45)',
      },
    },
  },
  plugins: [],
};
