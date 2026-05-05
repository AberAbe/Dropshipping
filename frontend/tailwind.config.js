/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        playful: {
          50: '#fdf2f8',
          500: '#ec4899',
          600: '#db2777',
        },
        light: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
        },
        dark: {
          900: '#1a1a1a',
          800: '#2d2d2d',
        },
        gold: '#d4af37',
      }
    },
  },
  plugins: [],
}
