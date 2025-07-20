/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors - defined in src/design/tokens.ts
        brand: {
          primary: '#683C27', // Deep reddish-brown
          secondary: '#00B4D8', // Teal/turquoise accent
          face: '#A89B6F', // Face Shape - darker goldy beige
          best: '#7A4D32', // "Best of You" - dark brown/goldy-brown matt
          aesthetic: '#5F5F5F', // "AESTHETIC" - gray tone
        },

        // Background colors
        background: {
          primary: '#FFFFFF',
          secondary: '#F9F8F6', // Light beige
          dark: '#2C1810', // Deep brown/black
        },

        // Text colors
        text: {
          primary: '#1A1A1A',
          secondary: '#666666',
          light: '#FFFFFF',
        },

        // Button colors
        button: {
          primary: '#00B4D8',
          secondary: '#FFFFFF',
        },

        // System colors
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(222.2, 47.4%, 11.2%)',
          foreground: 'hsl(210, 40%, 98%)',
        },
        gold: {
          50: '#fff9e6',
          100: '#ffefb3',
          200: '#ffe680',
          300: '#ffdc4d',
          400: '#ffd31a',
          500: '#e6b800',
          600: '#b38f00',
          700: '#806600',
          800: '#4d3d00',
          900: '#1a1400',
        },
        beige: {
          50: '#f9f8f6',
          100: '#f2f0ec',
          200: '#e4e0d9',
          300: '#d6d0c6',
          400: '#c8c0b3',
          500: '#bab0a0',
          600: '#958a7d',
          700: '#6f685d',
          800: '#4a453e',
          900: '#25231f',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Times New Roman', 'serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #2C1810 0%, #683C27 100%)',
      },
    },
  },
  plugins: [],
};
