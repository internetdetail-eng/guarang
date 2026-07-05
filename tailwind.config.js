/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#05050a',
        panel: '#12141c',
        neon: {
          cyan: '#00f3ff',
          purple: '#a855f7',
        },
        stat: {
          str: '#ff5c5c',
          vit: '#4ade80',
          int: '#38bdf8',
          per: '#c084fc',
          cha: '#f472b6',
        },
        rank: {
          E: '#7d8aa3',
          D: '#00f3ff',
          C: '#a855f7',
          B: '#f472b6',
          A: '#facc15',
          S: '#34d399',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
      keyframes: {
        caretBlink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        sysPulse: { '0%, 100%': { opacity: '0.35' }, '50%': { opacity: '1' } },
      },
      animation: {
        caret: 'caretBlink 1s step-start infinite',
        pulse2: 'sysPulse 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
