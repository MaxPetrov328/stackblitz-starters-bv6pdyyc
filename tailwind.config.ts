/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neuro: {
          50: '#f6fbff',
          100: '#eaf6ff',
          500: '#5ee3ff',
          600: '#2ad7ff',
          700: '#00b8f0'
        },
        glass: 'rgba(255,255,255,0.06)'
      },
      backgroundImage: {
        'neural-pattern': 'radial-gradient(circle at 10% 10%, rgba(94,227,255,0.06), transparent 10%), radial-gradient(circle at 90% 90%, rgba(122,78,255,0.04), transparent 10%)'
      }
    }
  },
  plugins: []
}