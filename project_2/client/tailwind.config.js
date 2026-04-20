/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        shell: '#0a1017',
        panel: '#111a24',
        edge: '#223043',
        ink: '#d8e4f2',
        muted: '#90a2b5',
        signal: '#44d1ff',
        money: '#5ef5a2',
      },
      fontFamily: {
        sans: ['Manrope', 'Segoe UI', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        card: '0 30px 60px -40px rgba(13, 22, 34, 0.9)',
      },
    },
  },
  plugins: [],
}

