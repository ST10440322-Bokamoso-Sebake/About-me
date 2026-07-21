/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        isaacblue: '#8B5CF6',   // Vivid Purple (replaces Hot pink)
        isaactext: '#9ca3af',
        dark: '#0A001A',         // Deep purple-black (dark mode bg)
        darkCard: '#1D0B3B',     // Dark purple (dark mode cards)
        lavender: '#C4B5FD',     // Violet 300
        roseGold: '#D8B4E2',     // Soft Lilac
        blush: '#E9D5FF',        // Purple 200
        deepRose: '#6D28D9',     // Violet 700
        glow: '#A855F7',         // Purple 500
      },
      fontFamily: {
        sans: ['Quicksand', 'Inter', 'sans-serif'],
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
