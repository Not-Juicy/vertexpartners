/**
 * Design tokens — single source of truth.
 * Mirrors the brand guideline document.
 */

export const designTokens = {
  colors: {
    // Primary palette
    navy: {
      900: '#0B2343', // Executive Navy
      500: '#294E7A', // Slate Blue
    },
    gold: {
      600: '#C9A86A', // Premium Gold
      400: '#D8BF8A',
    },
    white: {
      corporate: '#F7F8FA', // Corporate White
    },
    // Neutrals
    gray: {
      executive: '#636B74', // Executive Gray
      light: '#E6EBEB',     // Light Gray
    },
  },
  typography: {
    display: 'Playfair Display',
    body: 'Montserrat',
  },
  typeScale: {
    display1: 'clamp(48px, 7vw, 96px)',
    display2: 'clamp(40px, 5.5vw, 76px)',
    display3: 'clamp(32px, 4vw, 52px)',
    display4: 'clamp(28px, 3.5vw, 44px)',
    body: '15px',
  },
  spacing: {
    sectionY: '120px',
    sectionYTight: '80px',
  },
  motion: {
    ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    duration: {
      fast: 200,
      base: 300,
      slow: 600,
      slower: 800,
    },
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
} as const;

export type DesignTokens = typeof designTokens;
