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
      },
      colors: {
        srm: {
          blue: '#1e3a8a',
          gold: '#fbbf24',
          gray: '#404020'
        }
      }
    },
  },
  plugins: [],
}
