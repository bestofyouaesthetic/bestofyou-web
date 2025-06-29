import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          100: '#faf3e0',
          200: '#f5e7c1',
          300: '#f0dba3',
          400: '#ebcf84',
          500: '#e6c366',
          600: '#e1b747',
          700: '#dcab29',
          800: '#d79f0a',
          900: '#c28f09',
        },
        beige: {
          50: '#faf9f6',
          100: '#f5f3ed',
          200: '#ebe7db',
          300: '#e1dac9',
          400: '#d7ceb7',
          500: '#cdc1a5',
          600: '#c3b593',
          700: '#b9a981',
          800: '#af9d6f',
          900: '#a5915d',
        },
      },
    },
  },
  plugins: [],
};

export default config;
