/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // default body font
        sans: ['"Onest"', 'system-ui', 'sans-serif'],
        // custom utility for headings
        heading: ['"Raleway"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
