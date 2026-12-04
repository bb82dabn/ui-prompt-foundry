/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light neutral professional theme
        foundry: {
          bg: '#f8f8f6',
          surface: '#ffffff',
          panel: '#f3f3f0',
          border: '#e2e2dc',
          borderStrong: '#c8c8c0',
          muted: '#8a8a80',
          text: '#1a1a16',
          textSecondary: '#4a4a44',
          accent: '#1a56db',
          accentHover: '#1648c0',
          accentSubtle: '#eff4ff',
          accentMuted: '#c7d7fd',
          success: '#0e7f4f',
          successSubtle: '#ecfdf5',
          warning: '#92400e',
          warningSubtle: '#fffbeb',
          error: '#b91c1c',
          errorSubtle: '#fef2f2',
          strong: '#0f0f0c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        'foundry-sm': '0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.04)',
        'foundry': '0 2px 8px 0 rgba(0,0,0,0.08), 0 1px 3px -1px rgba(0,0,0,0.06)',
        'foundry-lg': '0 4px 16px 0 rgba(0,0,0,0.1), 0 2px 6px -2px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
}
