/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Matches /writing: Source Serif 4 for text, Hanken Grotesk for meta.
        display: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#ffffff',   // white, as on /writing
        ink: '#111111',
        blood: '#b2365f',   // links, hover
        clay: '#cf9a86',    // light warm accent, used only on the dark footer
        muted: '#666666',   // secondary text / meta
        faint: '#f2f2f2',   // subtle fills (thumbnails, tags)
        line: 'rgba(0,0,0,0.12)',
      },
    },
  },
  plugins: [],
}
