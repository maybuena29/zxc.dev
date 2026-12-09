/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        zxc: {
          bg: '#080b12',
          surface: '#111827',
          accent: '#38bdf8',
          neon: '#22d3ee',
          emerald: '#34d399',
          amber: '#fbbf24',
        },
      },
    },
  },
  plugins: [],
};
