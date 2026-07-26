/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        adpim: {
          primary: '#C84E29', // Terracotta / Coral Orange accent from design
          'primary-hover': '#B23F1C',
          dark: '#141A24',
          'dark-card': '#1C2432',
          surface: '#F8F9FA',
          'surface-card': '#FFFFFF',
          text: '#1C2024',
          muted: '#60646C',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, rgba(15, 23, 42, 0.4) 0%, rgba(15, 23, 42, 0.75) 100%)',
      }
    },
  },
  plugins: [],
}
