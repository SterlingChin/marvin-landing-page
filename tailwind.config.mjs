/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        'cream-dark': '#F0EBE3',
        'cream-darker': '#E5DFD5',
        ink: '#1A1A1A',
        'ink-light': '#3D3D3D',
        'ink-muted': '#6B6B6B',
        cyan: '#00E5FF',
        'cyan-dim': '#0097A7',
        amber: '#FFAB00',
        terminal: '#0D1321',
        'terminal-text': '#C8D6E5',
        'terminal-dim': '#4A5E7A',
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
