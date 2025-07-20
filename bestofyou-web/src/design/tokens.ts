/**
 * Design Tokens
 *
 * This file contains the design tokens (colors, typography, etc.) used throughout the application.
 * These values should be used consistently across all components.
 */

export const colors = {
  // Brand Colors
  brand: {
    // Face Shape color - used for accents and highlights
    faceShape: '#A89B6F',

    // "Best of You" text color - dark brown/goldy-brown matt
    bestOfYou: '#7A4D32',

    // "AESTHETIC" text color - gray tone
    aesthetic: '#5F5F5F',
  },

  // Functional colors
  text: {
    primary: '#333333',
    secondary: '#666666',
    disabled: '#999999',
  },

  // Background colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F9F9F9',
  },

  // Status colors
  status: {
    success: '#4CAF50',
    warning: '#FFC107',
    error: '#F44336',
    info: '#2196F3',
  },
} as const;

export const typography = {
  // Font families
  fontFamily: {
    sans: ['var(--font-inter)', 'sans-serif'],
    // Add other font families as needed
  },

  // Font sizes
  fontSize: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem', // 48px
    '6xl': '3.75rem', // 60px
  },

  // Font weights
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },
} as const;

// Export the theme for direct use in styled-components or emotion if needed
export const theme = {
  colors,
  typography,
} as const;

export type Theme = typeof theme;
