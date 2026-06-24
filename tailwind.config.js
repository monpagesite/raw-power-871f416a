/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#2A2A2A',
        accent: '#FFA726',
        background: '#0D0D0D',
        surface: '#1A1A1A',
        text: '#F5F5F5',
        'text-muted': '#A0A0A0',
        border: 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        wider: '0.05em',
      },
    },
  },
  plugins: [],
}
