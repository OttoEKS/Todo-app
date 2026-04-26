/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        retro: ['"Press Start 2P"', 'cursive'],
        mono: ['"VT323"', 'monospace'],
      },
      colors: {
        neon: {
          green: '#39ff14',
          pink: '#ff007f',
          cyan: '#00ffff',
          yellow: '#ffff00',
        }
      },
      boxShadow: {
        'retro': '4px 4px 0px 0px rgba(57, 255, 20, 1)',
        'retro-pink': '4px 4px 0px 0px rgba(255, 0, 127, 1)',
        'retro-cyan': '4px 4px 0px 0px rgba(0, 255, 255, 1)',
        'retro-sm': '2px 2px 0px 0px rgba(57, 255, 20, 1)',
      }
    },
  },
  plugins: [],
}
