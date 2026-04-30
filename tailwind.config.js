/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./services/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        'rev-green': {
          DEFAULT: '#309D59',
          light: '#6FC28E',
          lighter: '#A4D9B6',
        },
        'rev-navy': {
          DEFAULT: '#0E163B',
          light: '#565B73',
          lighter: '#898E9D',
        },
        'rev-gray': {
          light: '#F4F5F7',
          DEFAULT: '#FFFFFF',
        }
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(37, 99, 235, 0.2)',
        'card': '0 20px 40px -15px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    }
  },
  plugins: [],
}
