/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0b0e11',
          surface: '#1a1d20',
          surface2: '#2b2f36',
          border: '#2b2f36',
          text: '#eaecef',
          textSecondary: '#848e9c',
        },
        primary: {
          DEFAULT: '#2962ef',
          hover: '#1e4fda',
        },
        success: {
          DEFAULT: '#0ecb81',
          hover: '#0bb368',
          bg: 'rgba(14, 203, 129, 0.1)',
        },
        danger: {
          DEFAULT: '#f6465d',
          hover: '#e0364e',
          bg: 'rgba(246, 70, 93, 0.1)',
        },
      },
    },
  },
  plugins: [],
}


