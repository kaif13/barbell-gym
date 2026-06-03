/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: 'var(--bg-void)',
        surface: 'var(--bg-surface)',
        raised: 'var(--bg-raised)',
        brass: 'var(--brass)',
        crimson: 'var(--crimson)',
        bone: 'var(--text-bone)',
        ash: 'var(--text-ash)',
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
        serif: ['Source Serif 4', 'serif'],
        quote: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
