import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F2B46',
          light: '#1A3D5C',
          dark: '#0A1F33',
          50: '#E8EEF4',
          100: '#C5D4E3',
          200: '#9FB8CF',
          300: '#799CBB',
          400: '#5C87AD',
          500: '#3F729E',
          600: '#2D5A82',
          700: '#1A3D5C',
          800: '#0F2B46',
          900: '#071A2C',
        },
        accent: {
          DEFAULT: '#C5A55A',
          light: '#D4BA7A',
          dark: '#A8893F',
          50: '#FAF6EC',
          100: '#F2E9CE',
          200: '#E6D5A3',
          300: '#D4BA7A',
          400: '#C5A55A',
          500: '#B5923F',
          600: '#A8893F',
          700: '#8A6F30',
          800: '#6D5725',
          900: '#4F3F1B',
        },
        slate: '#F8FAFC',
        dark: '#1E293B',
        muted: '#64748B',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
