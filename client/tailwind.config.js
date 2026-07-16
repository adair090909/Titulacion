/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
        },
        olive: '#6b8e23',
        beige: '#f5f1e8',
      },
      boxShadow: {
        soft: '0 16px 36px -24px rgba(17, 24, 39, 0.45)',
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at 10% 20%, rgba(16,185,129,0.2), transparent 40%), radial-gradient(circle at 90% 5%, rgba(107,142,35,0.2), transparent 35%), linear-gradient(135deg, #f8f7ef 0%, #ffffff 45%, #f0fdf4 100%)',
      },
    },
  },
  plugins: [],
}
