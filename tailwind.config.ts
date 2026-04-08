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
        brand: {
          DEFAULT: '#FFD700',
          dark: '#E6C200',
          light: '#FFF3A3',
          muted: '#FFF9D6',
        },
        action: {
          DEFAULT: '#0068FF',
          dark: '#1D4ED8',
          light: '#DBEAFE',
        },
        dark: {
          DEFAULT: '#0A0A0F',
          card: '#131318',
          elevated: '#1A1A22',
        },
        success: '#16A34A',
        warning: '#D97706',
        danger: '#DC2626',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'card': '0 20px 40px rgba(0,0,0,0.3)',
        'glow-brand': '0 8px 30px rgba(255, 215, 0, 0.25)',
        'glow-phone': '0 40px 80px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}
export default config
