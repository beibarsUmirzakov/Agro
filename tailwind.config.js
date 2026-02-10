/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '600px',
          md: '728px',
          lg: '984px',
          xl: '1240px',
        },
      },
      fontFamily: {
        sans: ['Geologica', 'sans-serif'],
      },
      fontSize: {
        'section-title': ['18px', { lineHeight: '24px', fontWeight: '700' }], 
        'card-title': ['14px', { lineHeight: '18px', fontWeight: '700' }],
        'caption': ['12px', '16px'],
        'hero': ['28px', { lineHeight: '34px', fontWeight: '800' }], 
      },
      colors: {
        'brand-green': '#22C55E', 
        'brand-dark': '#1C1917',
        'bg-main': '#F9FAFB',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      }
    },
  },
  plugins: [],
}