/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F3EAD9',
        surface: '#FFFFFF',
        'surface-raised': '#EAE0CC',
        ink: '#2B2420',
        muted: '#8C8072',
        signal: '#1F3A5F',
        cat: {
          astronomy: '#4B4A8F',
          literature: '#9C3547',
          coding: '#3F7350',
          cultural: '#9C4A72',
          music: '#2E6E82',
          sports: '#B5651D',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
