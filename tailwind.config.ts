import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          green: '#1B4332',
          'green-light': '#2D6A4F',
        },
        neural: {
          blue: '#0A0F2E',
        },
        sunset: {
          orange: '#FF6B35',
          yellow: '#FFD166',
        },
      },
    },
  },
  plugins: [],
}

export default config
