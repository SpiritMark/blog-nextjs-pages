/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#6366f1',
        'secondary': '#8b5cf6',
        'accent': '#06b6d4',
        'dark-bg': '#0f172a',
        'dark-surface': '#1e293b',
        'dark-card': '#334155',
        // 程序员晓刘主题色彩
        'neon-blue': '#0ff0fc',
        'neon-purple': '#bc13fe',
        'neon-green': '#39ff14',
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'typewriter': 'typewriter 3s steps(40) 1s 1 normal both',
        'gradient-xl': 'gradient-xl 3s linear infinite',
        'typing-xl': 'typing-xl 3.5s steps(40, end)',
        'blink-caret-xl': 'blink-caret-xl .75s step-end infinite',
        'glow-xl': 'glow-xl 2s ease-in-out infinite alternate',
        'ping-neon': 'ping-neon 1s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glow: {
          from: { 'box-shadow': '0 0 20px #6366f1' },
          to: { 'box-shadow': '0 0 30px #8b5cf6, 0 0 40px #06b6d4' }
        },
        typewriter: {
          from: { width: '0' },
          to: { width: '100%' }
        },
        'gradient-xl': {
          '0%': { 'background-position': '0% center' },
          '100%': { 'background-position': '200% center' }
        },
        'typing-xl': {
          from: { width: '0' },
          to: { width: '100%' }
        },
        'blink-caret-xl': {
          'from, to': { 'border-color': 'transparent' },
          '50%': { 'border-color': '#0ff0fc' }
        },
        'glow-xl': {
          from: { 'box-shadow': '0 0 5px #0ff0fc, 0 0 10px #0ff0fc, 0 0 15px #0ff0fc' },
          to: { 'box-shadow': '0 0 10px #0ff0fc, 0 0 20px #0ff0fc, 0 0 30px #0ff0fc' }
        },
        'ping-neon': {
          '75%, 100%': {
            transform: 'scale(2)',
            opacity: '0',
            'box-shadow': '0 0 20px #0ff0fc'
          }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
