/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slateInk: '#10212b',
        clay: '#c46f3e',
        sunrise: '#f4b563',
        mint: '#d6efe8',
      },
      boxShadow: {
        card: '0 12px 35px rgba(16, 33, 43, 0.09)',
      },
    },
  },
  plugins: [],
}

