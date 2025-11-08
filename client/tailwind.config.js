/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        indic: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      colors: {
        'india-saffron': '#FF9933',
        'india-green': '#138808',
        'india-blue': '#000080',
        'festive-red': '#D70040',
        'festive-gold': '#FFD700',
      },
      aspectRatio: {
        'a4': '210 / 297', // A4 aspect ratio
      }
    },
  },
  plugins: [],
}