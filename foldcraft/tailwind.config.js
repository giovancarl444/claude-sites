/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        geist: ['Geist', 'sans-serif'],
      },
      // 98 is not in Tailwind's default opacity scale; needed for the
      // mobile menu's `bg-black/98` overlay.
      opacity: {
        98: '0.98',
      },
    },
  },
  plugins: [],
}
