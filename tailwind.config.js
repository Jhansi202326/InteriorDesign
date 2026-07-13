/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f5f0eb',
          100: '#e8ddd2',
          200: '#d4c4a8',
          300: '#c0a87a',
          400: '#b09060',
          500: '#a07848',
          600: '#8a6538',
          700: '#6e4f2c',
          800: '#523a20',
          900: '#3a2a16',
        },
        dark: {
          50:  '#f5f5f5',
          100: '#e0e0e0',
          200: '#b0b0b0',
          300: '#808080',
          400: '#505050',
          500: '#2d2d2d',
          600: '#252525',
          700: '#1a1a1a',
          800: '#121212',
          900: '#0a0a0a',
        },
        cream: {
          50:  '#fdfcfa',
          100: '#faf6f0',
          200: '#f5ede0',
          300: '#efe3d0',
          400: '#e8d5ba',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
