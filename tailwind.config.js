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
        endiama: {
          green: '#0B7A4B',
          'green-dark': '#085c38',
          'green-light': '#0d9b5e',
          'green-50': '#f0faf5',
          'green-100': '#d1f0e0',
          gold: '#C8973A',
          'gold-light': '#e5b557',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
