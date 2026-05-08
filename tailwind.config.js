/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 900: '#0a1628', 800: '#122040', 700: '#1a3060' },
        gold: { 400: '#f4c430', 500: '#e6a817', 600: '#c8900a' },
        cream: '#fdf6e3',
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        sans: ['Trebuchet MS', 'sans-serif'],
      }
    }
  },
  plugins: []
}
