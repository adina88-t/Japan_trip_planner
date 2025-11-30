/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sakura': {
          50: '#fef7f7',
          100: '#fdeaea',
          200: '#fbd5d5',
          300: '#f7b4b4',
          400: '#f18989',
          500: '#e85d5d',
          600: '#d93d3d',
          700: '#b62f2f',
          800: '#962a2a',
          900: '#7d2828',
        },
        'zen': {
          50: '#f6f7f8',
          100: '#e8eaed',
          200: '#d1d5db',
          300: '#a8b0bc',
          400: '#7a8a9c',
          500: '#5d6b7a',
          600: '#4a5568',
          700: '#3d4756',
          800: '#343e4a',
          900: '#2d3748',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}