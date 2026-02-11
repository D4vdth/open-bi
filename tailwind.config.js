/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: '#fce7f3',
          rose: '#ffe4e6',
          violet: '#ede9fe',
          purple: '#f3e8ff',
          blue: '#dbeafe',
          cyan: '#cffafe',
          teal: '#ccfbf1',
          green: '#dcfce7',
        }
      }
    },
  },
  plugins: [],
}
