/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        emeraldglass: '#0f766e',
        waterblue: '#7dd3fc',
        glass: 'rgba(255,255,255,0.12)'
      },
      boxShadow: {
        glow: '0 25px 80px rgba(34, 197, 94, 0.18)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top left, rgba(56, 189, 248, 0.35), transparent 35%), linear-gradient(135deg, #134e4a 0%, #0f766e 100%)'
      }
    }
  },
  plugins: []
}
