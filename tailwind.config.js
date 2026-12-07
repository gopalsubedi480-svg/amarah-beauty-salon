/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: '#850B3D',
        deepwine: '#590A2D',
        luxuryDark: '#1C0811',
        champagne: '#D6B46A',
        champagneLight: '#E9D39E',
        softpink: '#FBE5EC',
        cream: '#FFF9F5',
      },
      fontFamily: {
        serifEn: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sansEn: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serifAr: ['"Amiri"', 'Georgia', 'serif'],
        sansAr: ['"Tajawal"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft-luxury': '0 12px 36px -8px rgba(89, 10, 45, 0.10)',
        'gold-glow': '0 8px 24px -4px rgba(214, 180, 106, 0.28)',
      },
    },
  },
  plugins: [],
};
