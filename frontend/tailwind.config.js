/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#050505",
        soft: "#111111",
        accent: "#a1a1aa",
        premium: "#ffffff",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'], 
      },
      letterSpacing: {
        'micro': '-0.05em',
        'ultra': '0.3em',
      },
      // Ensure these are inside 'extend'
      animation: {
        'reveal-blur': 'reveal-blur 1.8s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'fade-in': 'fade-in 1.2s ease-out 0.5s forwards',
      },
      keyframes: {
        'reveal-blur': {
          '0%': { filter: 'blur(20px)', opacity: 0, transform: 'scale(1.1)' },
          '100%': { filter: 'blur(0px)', opacity: 1, transform: 'scale(1)' },
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}