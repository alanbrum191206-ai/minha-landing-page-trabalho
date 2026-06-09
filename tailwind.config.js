/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontSize: {
      xs: ['12px', '16px'],
      sm: ['14px', '20px'],
      base: ['16px', '19.5px'],
      lg: ['18px', '21.94px'],
      xl: ['20px', '24.38px'],
      '2xl': ['24px', '29.26px'],
      '3xl': ['28px', '50px'],
      '4xl': ['48px', '58px'],
      '5xl': ['56px', '64px'],
      '8xl': ['96px', '106px']
    },
    extend: {
      fontFamily: {
        palanquin: ['Palanquin', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        'jet':          '#0A0A0A',
        'navy-dark':    '#0B2447',
        'navy-mid':     '#0D3B6B',
        'electric':     '#1D4ED8',
        'electric-lt':  '#3B82F6',
        'off-white':    '#F8FAFC',
        'slate-gray':   '#6D6D6D',
        'white-400':    'rgba(255,255,255,0.80)',
        'brand-blue':   '#0F4C81',
        'brand-dark':   '#0B2447',
        'brand-light':  '#EFF8FF',
        'brand-cool':   '#1D4ED8',
      },
      boxShadow: {
        '3xl': '0 10px 40px rgba(0, 0, 0, 0.15)',
        'blue': '0 8px 32px rgba(29, 78, 216, 0.35)',
      },
      screens: {
        "wide": "1440px"
      }
    },
  },
  plugins: [],
}