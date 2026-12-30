/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Geist Mono', 'monospace'],
      },
      colors: {
        canvas: '#0A0A0A',
        'brand-primary': '#6366F1',
        'brand-secondary': '#22D3EE',
        'signal-commit': '#10B981',
        'signal-best-case': '#F59E0B',
        'signal-slippage': '#F43F5E',
        'signal-ai': '#A78BFA',
        'text-hero': '#FFFFFF',
        'text-primary': '#F4F4F5',
        'text-secondary': '#A1A1AA',
        'text-muted': '#52525B',
      },
      borderRadius: {
        panel: '20px',
      },
    },
  },
  plugins: [],
};

