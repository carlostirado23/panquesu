/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdf8f0',
          100: '#faefd8',
          200: '#f5deb0',
        },
        caramel: {
          400: '#d4923a',
          500: '#b87333',
          600: '#9a5e28',
        },
        espresso: {
          800: '#3b2010',
          900: '#1e0f05',
        },
        // Paleta HomePage (rediseño)
        mantequilla: 'oklch(0.945 0.055 95 / <alpha-value>)',
        crema:       'oklch(0.975 0.02 95 / <alpha-value>)',
        tinta:       'oklch(0.22 0.03 50 / <alpha-value>)',
        corozo:      'oklch(0.52 0.19 28 / <alpha-value>)',
        queso:       'oklch(0.88 0.14 92 / <alpha-value>)',
        sand: {
          300: '#e8d5b0',
          400: '#d4ba8a',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        titular: ['Young Serif', 'Georgia', 'serif'],
        texto: ['Instrument Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
