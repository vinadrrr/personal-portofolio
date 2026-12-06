/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      colors: {
        paper: '#FCFBF8',
        ink: '#14202B',
        soft: '#3A4856',
        muted: '#4E5B68',
        rule: '#DAD8D0',
        blue: { DEFAULT: '#1F5BFF', deep: '#1646CC', tint: '#E8EEFF' },
        orange: { DEFAULT: '#F05A0E', deep: '#B93C00', tint: '#FFEFE3', wash: '#FFE2CF' },
        teal: { DEFAULT: '#0B8F78', deep: '#067160', tint: '#E3F5F0' },
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      maxWidth: {
        page: '1200px',
      },
    },
  },
  plugins: [],
}

