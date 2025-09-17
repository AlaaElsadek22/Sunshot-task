/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sunshot Brand Colors
        'tar': '#0e071c',           // Dark navy/black
        'off-white': '#f0f1f7',     // Off-white background
        'navy-royal': '#0d1752',    // Navy royal blue
        'red-orange': '#c63a1e',    // Red orange accent
        'baby-blue': '#87d9f5',     // Baby blue accent
        'grey': '#c9c8c3',          // Grey text/borders
        'yellow': '#ffca5f',        // Yellow accent
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '80px',
          sm: '80px',
          lg: '80px',
          xl: '80px',
          '2xl': '80px',
        },
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
      gap: {
        '24': '24px',
      },
      height: {
        '18': '70px',
      },
      fontFamily: {
        'sans': ['Outfit', 'sans-serif'],
        'outfit': ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'sunshot': '0 2px 10px rgba(0, 0, 0, 0.1)',
        'sunshot-lg': '0 5px 20px rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        'sunshot': '8px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
            'slide-in-right': 'slideInRight 0.6s ease-out',
            'marquee': 'marquee 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
            },
            marquee: {
              '0%': { transform: 'translateX(0%)' },
              '100%': { transform: 'translateX(-50%)' },
            },
      }
    },
  },
  plugins: [],
}
