// Sunshot Beauty Brand Colors Configuration
// This file contains all color shades used in the design

export const colors = {
  // Primary Brand Colors
  primary: {
    tar: '#0e071c',           // Dark navy/black
    offWhite: '#f0f1f7',      // Off-white background
    navyRoyal: '#0d1752',     // Navy royal blue
    redOrange: '#c63a1e',     // Red orange accent
    babyBlue: '#87d9f5',      // Baby blue accent
    grey: '#c9c8c3',          // Grey text/borders
    yellow: '#ffca5f',        // Yellow accent
  },

  // Secondary Colors
  secondary: {
    pink: {
      50: '#fdf2f8',
      100: '#fce7f3',
      200: '#fbcfe8',
      300: '#f9a8d4',
      400: '#f472b6',
      500: '#ec4899',
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843',
      950: '#500724',
    },
    green: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
      950: '#052e16',
    },
    yellow: {
      50: '#fefce8',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
      950: '#451a03',
    }
  },

  // Neutral Colors
  neutral: {
    gray: {
      50: '#f8fafc',   // Light backgrounds
      100: '#f1f5f9',  // Card backgrounds
      200: '#e2e8f0',  // Borders
      300: '#cbd5e1',  // Text secondary
      400: '#94a3b8',  // Text muted
      500: '#64748b',  // Text medium
      600: '#475569',  // Text dark
      700: '#334155',  // Text darker
      800: '#1e293b',  // Text darkest
      900: '#0f172a',  // Almost black
      950: '#020617',  // Pure black
    },
    white: '#ffffff',
    black: '#000000',
  },

  // Semantic Colors
  semantic: {
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },

  // Design-specific colors from the screenshot
  design: {
    // Header colors
    headerBg: '#1e3a8a',
    headerText: '#ffffff',
    
    // Button colors
    primaryButton: '#f97316',
    primaryButtonHover: '#ea580c',
    secondaryButton: '#ffffff',
    secondaryButtonBorder: '#1e3a8a',
    
    // Hero section colors
    heroBg: '#ffffff',
    heroAccent: '#fce7f3', // Soft pink background
    heroText: '#1e293b',
    heroTextLight: '#64748b',
    
    // Card colors
    cardBg: '#ffffff',
    cardBorder: '#e2e8f0',
    cardShadow: 'rgba(0, 0, 0, 0.1)',
    
    // Footer colors
    footerBg: '#1e3a8a',
    footerText: '#ffffff',
    footerTextSecondary: '#cbd5e1',
    
    // Trust banner colors
    trustBg: '#1e3a8a',
    discountBg: '#60a5fa',
    
    // Product card colors
    productBadge: '#f97316',
    productPrice: '#1e3a8a',
    productRating: '#fbbf24',
  }
}

// Tailwind CSS class mappings
export const tailwindColors = {
  // Primary colors
  'sunshot-blue': colors.primary.blue,
  'sunshot-orange': colors.primary.orange,
  
  // Secondary colors  
  'sunshot-pink': colors.secondary.pink,
  'sunshot-green': colors.secondary.green,
  'sunshot-yellow': colors.secondary.yellow,
  
  // Neutral colors
  'sunshot-gray': colors.neutral.gray,
}

// Common color combinations
export const colorCombinations = {
  primary: {
    background: colors.design.headerBg,
    text: colors.design.headerText,
    accent: colors.design.primaryButton,
  },
  secondary: {
    background: colors.design.cardBg,
    text: colors.design.heroText,
    border: colors.design.cardBorder,
  },
  hero: {
    background: colors.design.heroBg,
    text: colors.design.heroText,
    accent: colors.design.heroAccent,
  },
  footer: {
    background: colors.design.footerBg,
    text: colors.design.footerText,
    textSecondary: colors.design.footerTextSecondary,
  }
}

export default colors
