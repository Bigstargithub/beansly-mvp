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
        coffee: {
          50: '#f8f6f4',
          100: '#ede8e3',
          200: '#ddd4c7',
          300: '#c7b8a3',
          400: '#b09a7e',
          500: '#9f8565',
          600: '#8d7459',
          700: '#75604c',
          800: '#614f41',
          900: '#524237',
        },
      },
    },
  },
  plugins: [],
}
export default config

