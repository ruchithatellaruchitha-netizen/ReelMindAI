/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#060814',
        darkCard: '#0F172A',
        darkBorder: '#1E293B',
        primary: '#00F0FF',
        secondary: '#00FF87',
        accent: '#EC4899',
        purplePrimary: '#3B82F6',
        success: '#10B981',
        warning: '#F59E0B',
        darkText: '#F9FAFB',
        mutedText: '#94A3B8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 25px -5px rgba(0, 240, 255, 0.4)',
        cyanGlow: '0 0 25px -5px rgba(0, 255, 135, 0.4)',
      }
    },
  },
  plugins: [],
}
