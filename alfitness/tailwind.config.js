/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'green-primary': '#1D9E75',
        'green-dark': '#0F6E56',
        'purple-fit': '#5046C8',
        'gold-fit': '#C8772A',
        'pink-fit': '#C83A5C',
        'blue-fit': '#378ADD',
        'dark-bg': '#080810',
        'dark-card': '#13131F',
        'dark-border': '#252538',
        'text-secondary': '#888899',
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.4s ease-out',
        'slide-up': 'slide-up 0.35s ease-out',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%': { transform: 'scale(1.18)', opacity: '0.15' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
