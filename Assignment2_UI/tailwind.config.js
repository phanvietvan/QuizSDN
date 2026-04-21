/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0052FF',
        'primary-container': '#D6E2FF',
        surface: '#F8F9FA',
        'surface-container-low': '#F0F3F8',
        'surface-container-lowest': '#FFFFFF',
        'on-surface': '#1A1C1E',
        'on-surface-variant': '#44474E',
        outline: '#74777F',
        'outline-variant': '#C4C6D0',
        error: '#BA1A1A',
        'error-container': '#FFDAD6',
        'on-error-container': '#410002',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
