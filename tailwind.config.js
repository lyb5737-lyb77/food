/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream:        '#FFF8F0',
        peach:        '#FFD6A5',
        coral:        '#FF8B6B',
        mint:         '#A8E6CF',
        butter:       '#FFE08C',
        cocoa:        '#6B4F3A',
        'cocoa-soft': '#9A8472',
        alert:        '#FF6B6B',
        'mint-dark':  '#6BC9A8',
        'coral-dark': '#E56A4E',
      },
      fontFamily: {
        sans: ['Noto Sans KR', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        card: '0 4px 24px 0 rgba(107,79,58,0.10)',
        btn:  '0 2px 8px 0 rgba(255,139,107,0.25)',
      },
      minHeight: { touch: '72px' },
      minWidth:  { touch: '72px' },
    },
  },
  plugins: [],
}
