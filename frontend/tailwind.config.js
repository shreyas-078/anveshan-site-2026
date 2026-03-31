/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-2': 'var(--color-surface-2)',
        border: 'var(--color-border)',
        violet: {
          DEFAULT: 'var(--color-violet)',
          dim: 'var(--color-violet-dim)',
          glow: 'var(--color-violet-glow)',
        },
        text: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
        },
      },
      fontFamily: {
        azurite: ['Azurite', 'serif'],
        display: ['Orbitron', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 7s ease-in-out infinite',
        'glitch': 'glitch 4s infinite',
        'scan': 'scan 10s linear infinite',
        'marquee': 'marquee-scroll 28s linear infinite',
        'spin-slow': 'spin 12s linear infinite',
        'fade-in': 'fadeIn 0.6s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        glitch: {
          '0%, 90%, 100%': { clipPath: 'inset(0 0 0 0)', transform: 'translate(0)' },
          '92%': { clipPath: 'inset(20% 0 30% 0)', transform: 'translate(-3px, 2px)' },
          '94%': { clipPath: 'inset(50% 0 10% 0)', transform: 'translate(3px, -2px)' },
          '96%': { clipPath: 'inset(10% 0 60% 0)', transform: 'translate(-2px, 0)' },
          '98%': { clipPath: 'inset(40% 0 20% 0)', transform: 'translate(2px, 1px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'marquee-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
