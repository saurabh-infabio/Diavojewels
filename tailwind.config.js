/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#B8963E',
          light: '#D4AF6A',
          dark: '#8A6E28',
        },
        charcoal: '#1C1C1C',
        graphite: '#2A2A2A',
        warmwhite: '#FAF7F2',
        cream: '#F3EDE3',
        ivory: '#EDE5D8',
        parchment: '#E8DFD0',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'luxury-radial': 'radial-gradient(ellipse at 60% 40%, rgba(184,150,62,0.12) 0%, transparent 70%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
