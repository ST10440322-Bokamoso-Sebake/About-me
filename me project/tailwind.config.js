/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        isaacblue: '#7C3AED',   // Vivid Violet
        isaactext: '#6B6478',
        cream: '#FAF7F2',        // Warm editorial parchment (light mode bg)
        creamCard: '#FFFFFF',
        dark: '#090610',         // Deep obsidian (dark mode bg)
        darkCard: '#120B1E',     // Dark obsidian-violet card
        lavender: '#C084FC',     // Purple 400
        roseGold: '#E879F9',     // Fuchsia glow
        yarnRose: '#D97706',     // Warm amber/copper secondary accent
        blush: '#E9D5FF',        // Purple 200
        deepRose: '#5B21B6',     // Deep Violet
        glow: '#A855F7',         // Purple 500
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1) rotate(180deg)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-20px) rotate(0deg) translateX(0)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg) translateX(40px)', opacity: '0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
      animation: {
        blob: 'blob 7s infinite',
        shimmer: 'shimmer 2s infinite linear',
        sparkle: 'sparkle 3s ease-in-out infinite',
        'petal-fall': 'petalFall 8s linear infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        'gradient-x': 'gradient-x 4s ease infinite',
      },
    },
  },
  plugins: [],
}
