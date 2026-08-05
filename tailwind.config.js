export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 45px rgba(124, 58, 237, 0.18)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at top, rgba(99,102,241,0.18), transparent 35%), radial-gradient(circle at bottom right, rgba(56,189,248,0.15), transparent 25%)',
      },
    },
  },
  plugins: [],
};
