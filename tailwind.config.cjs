/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkGray: {
          900: '#1A1A1A',
          800: '#242424',
          700: '#333333',
          600: '#4D4D4D',
          500: '#666666',
          400: '#999999',
          300: '#B3B3B3',
          200: '#CCCCCC',
          100: '#E6E6E6',
        }
      }
    },
  },
  plugins: [],
} 