import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'puff-cream': '#FEF3E8',
        'puff-blush': '#FFD6D6',
        'puff-lavender': '#E8D5F5',
        'puff-mint': '#D5F5E8',
        'puff-sky': '#D5E8F5',
        'puff-peach': '#FFE4CC',
        'puff-warm': '#FFF8F0',
        'puff-purple': {
          50: '#f5f0ff',
          100: '#ede5ff',
          200: '#ddd0ff',
          300: '#c4aaff',
          400: '#a87bff',
          500: '#8b4ff0',
          600: '#7a35e0',
          700: '#6524c0',
          800: '#5420a0',
          900: '#451c84',
        },
      },
      fontFamily: {
        display: ['Nunito', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'puff': '0 4px 20px rgba(200, 160, 255, 0.15)',
        'puff-lg': '0 8px 32px rgba(200, 160, 255, 0.2)',
        'puff-sm': '0 2px 8px rgba(200, 160, 255, 0.1)',
        'soft': '0 4px 20px rgba(0,0,0,0.06)',
        'soft-lg': '0 8px 32px rgba(0,0,0,0.08)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'bounce-gentle': 'bounce-gentle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      backgroundImage: {
        'gradient-pastel': 'linear-gradient(135deg, #FEF3E8 0%, #E8D5F5 100%)',
        'gradient-soft': 'linear-gradient(180deg, #FFF8F0 0%, #F5F0FF 100%)',
      },
    },
  },
  plugins: [],
}

export default config
