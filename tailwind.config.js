/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
        card: 'rgb(var(--c-card) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        paper: '#FBF5F3',
        soot: '#0F0E0E',
        accent: '#FAC30F',
        mute: 'rgb(var(--c-ink) / 0.62)',
        line: 'rgb(var(--c-ink) / 0.14)',
      },
      fontFamily: {
        sans: ['"Europa Grotesk"', 'Segoe UI', 'sans-serif'],
        serif: ['"Valencia Serial"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 0 rgb(15 14 14 / 0.05), 0 18px 40px rgb(15 14 14 / 0.06)',
      },
    },
  },
  plugins: [],
}
