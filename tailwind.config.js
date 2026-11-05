/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#174B66',
          50: '#F0F6F9',
          100: '#DCE8EE',
          200: '#BDD4DF',
          300: '#94B9CB',
          400: '#6497B0',
          500: '#174B66',
          600: '#133E55',
          700: '#0F3144',
          800: '#0B2433',
          900: '#071822',
        },
        secondary: {
          DEFAULT: '#2C8990',
          50: '#F0F8F9',
          100: '#DCF0F2',
          200: '#BCE2E5',
          300: '#90CCD2',
          400: '#5BAFB7',
          500: '#2C8990',
          600: '#236E74',
          700: '#1B5458',
          800: '#143E41',
          900: '#0D292B',
        },
        accent: {
          DEFAULT: '#C4E5E8',
          light: '#E2F3F5',
          dark: '#93CDD3',
        },
        navy: {
          DEFAULT: '#203443',
          light: '#314D62',
          dark: '#13212C',
        },
        surface: {
          light: '#F3F8FA',
          soft: '#EAF2F5',
          card: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

