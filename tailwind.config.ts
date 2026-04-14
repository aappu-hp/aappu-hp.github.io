import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'term-bg':          '#0a0a0a',
        'term-window':      '#0d1117',
        'term-titlebar':    '#161b22',
        'term-green':       '#00ff9f',
        'term-cyan':        '#00d4ff',
        'term-text':        '#c9d1d9',
        'term-muted':       '#8b949e',
        'term-border':      '#30363d',
        'term-red':         '#ff5f57',
        'term-yellow':      '#ffbd2e',
        'term-brightgreen': '#28ca41',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        blink:       'blink 1s step-end infinite',
        'fade-up':   'fadeUp 0.6s ease-out forwards',
        'glow-pulse':'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 6px rgba(0,255,159,0.2)' },
          '50%':      { boxShadow: '0 0 22px rgba(0,255,159,0.5), 0 0 44px rgba(0,255,159,0.15)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
