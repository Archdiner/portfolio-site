/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Iowan Old Style (built into Apple devices); Charis SIL from Google Fonts elsewhere.
        display: ['"Iowan Old Style"', '"Iowan Old Style BT"', '"Charis SIL"', 'Georgia', 'serif'],
        sans: ['"Iowan Old Style"', '"Iowan Old Style BT"', '"Charis SIL"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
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
