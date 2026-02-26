/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f7fbfc',
          100: '#eef7f8',
          200: '#d7eff0',
          300: '#bfe0e3',
          400: '#99cfd3',
          500: '#4db7bd',
          600: '#3a9b9f',
          700: '#297476',
          800: '#1b5153',
          900: '#0c2b2b'
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Montserrat', 'ui-sans-serif']
      }
    },
  },
  plugins: [],
}