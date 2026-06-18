import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors (from brand guidelines)
        navy: {
          900: '#0B2343', // Executive Navy
          800: '#0e1f3d',
          700: '#122D52',
          600: '#1a3a6a',
          500: '#294E7A', // Slate Blue
          400: '#3b62c4',
        },
        gold: {
          900: '#7a5f2c',
          800: '#9a7a3a',
          700: '#b89555',
          600: '#C9A86A', // Premium Gold
          500: '#d4b574',
          400: '#D8BF8A',
          300: '#E4C68B',
          200: '#E4D4A8',
          100: '#F0E2BE',
        },
        ivory: {
          DEFAULT: '#F7F8FA', // Corporate White
          50: '#FAFBFC',
          100: '#F7F8FA',
        },
        gray: {
          executive: '#636B74', // Executive Gray
          light: '#E6EBEB',     // Light Gray
        },
        ink: {
          DEFAULT: '#1E2330',
          soft: '#2C303A',
        },
        slate: {
          DEFAULT: '#636B74',
          soft: '#8A9299',
          mute: '#A0A8B0',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-montserrat)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // Editorial display scale
        'display-1': ['clamp(48px, 7vw, 96px)', { lineHeight: '1.02', letterSpacing: '-2.5px' }],
        'display-2': ['clamp(40px, 5.5vw, 76px)', { lineHeight: '1.05', letterSpacing: '-2px' }],
        'display-3': ['clamp(32px, 4vw, 52px)', { lineHeight: '1.08', letterSpacing: '-1.5px' }],
        'display-4': ['clamp(28px, 3.5vw, 44px)', { lineHeight: '1.1', letterSpacing: '-1.2px' }],
        'hero-num': ['clamp(56px, 7vw, 88px)', { lineHeight: '0.95', letterSpacing: '-3px' }],
      },
      letterSpacing: {
        'editorial': '2px',
        'display': '-0.02em',
        'display-tight': '-0.04em',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        '8xl': '1440px',
        'editorial': '1280px',
        'reading': '68ch',
      },
      boxShadow: {
        'sm': '0 1px 3px rgba(11, 35, 67, 0.04), 0 2px 6px rgba(11, 35, 67, 0.03)',
        'md': '0 4px 16px rgba(11, 35, 67, 0.06), 0 12px 32px rgba(11, 35, 67, 0.06)',
        'lg': '0 20px 60px rgba(11, 35, 67, 0.1)',
        'gold': '0 12px 30px rgba(201, 168, 106, 0.2)',
        'gold-glow': '0 0 40px rgba(201, 168, 106, 0.15)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0B2343 0%, #163B67 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C9A86A 0%, #E4C68B 100%)',
        'luxury-gold': 'linear-gradient(90deg, #C9A86A 0%, #E4C68B 100%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in-down': 'fadeInDown 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      fontFeatureSettings: {
        'tabular': '"lnum", "tnum"',
      },
    },
  },
  plugins: [],
};

export default config;
