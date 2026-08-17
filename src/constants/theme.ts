import { Platform } from 'react-native';

export const Palette = {
  // Warm Ivory & Sand Surfaces
  ivoryBg: '#FBF8F3',
  sandBg: '#F3EDE2',
  sandLight: '#FAF6EF',
  cardBg: '#FFFFFF',
  cardSubtle: '#F9F6F0',
  surfaceBorder: '#EDE7DC',
  borderStrong: '#D7CEBE',

  // Deep Charcoal Typography
  charcoal: '#1A1918',
  charcoalLight: '#2D2B29',
  charcoalMuted: '#66615B',
  charcoalSubtle: '#969087',

  // Brand Accent: Terracotta Heritage
  terracotta: '#C84B31',
  terracottaDark: '#A83B23',
  terracottaLight: '#FDF0EC',
  terracottaHover: '#B74129',

  // Secondary Accents: Bengal Mustard / Saffron
  mustard: '#D97706',
  mustardLight: '#FEF3C7',
  mustardDark: '#B45309',

  // Herbal Sage / Fresh Market Green
  sage: '#2D6A4F',
  sageLight: '#EBF5EF',
  sageDark: '#1E4735',

  // Status & Feedback
  success: '#15803D',
  successLight: '#DCFCE7',
  warning: '#D97706',
  warningLight: '#FEF3C7',
  danger: '#DC2626',
  dangerLight: '#FEE2E2',
  info: '#2563EB',
  infoLight: '#EFF6FF',

  // Neutral Overlay
  overlay: 'rgba(26, 25, 24, 0.45)',
  overlayDark: 'rgba(26, 25, 24, 0.7)',
  white: '#FFFFFF',
  black: '#000000',
};

export const Colors = {
  light: {
    background: Palette.ivoryBg,
    surface: Palette.cardBg,
    surfaceSubtle: Palette.cardSubtle,
    border: Palette.surfaceBorder,
    borderStrong: Palette.borderStrong,
    text: Palette.charcoal,
    textSecondary: Palette.charcoalMuted,
    textMuted: Palette.charcoalSubtle,
    primary: Palette.terracotta,
    primaryLight: Palette.terracottaLight,
    secondary: Palette.mustard,
    secondaryLight: Palette.mustardLight,
    accentGreen: Palette.sage,
    accentGreenLight: Palette.sageLight,
    tint: Palette.terracotta,
    tabIconDefault: Palette.charcoalSubtle,
    tabIconSelected: Palette.terracotta,
  },
  dark: {
    background: '#121110',
    surface: '#1C1B19',
    surfaceSubtle: '#252321',
    border: '#33302B',
    borderStrong: '#4D4942',
    text: '#F5F3EF',
    textSecondary: '#C2BCB2',
    textMuted: '#8C867B',
    primary: '#E06349',
    primaryLight: '#3A201A',
    secondary: '#F59E0B',
    secondaryLight: '#3D2D14',
    accentGreen: '#40916C',
    accentGreenLight: '#183325',
    tint: '#E06349',
    tabIconDefault: '#8C867B',
    tabIconSelected: '#E06349',
  },
} as const;

export const Typography = {
  // Primary modern sans-serif
  fontFamily: Platform.select({
    ios: 'PlusJakartaSans-Regular, -apple-system, BlinkMacSystemFont, sans-serif',
    android: 'PlusJakartaSans-Regular, Roboto, sans-serif',
    web: "'Plus Jakarta Sans', 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif",
    default: 'sans-serif',
  }),
  // Poiret One distinctive elegant display font
  serifFontFamily: Platform.select({
    ios: 'PoiretOne-Regular, cursive, Georgia, serif',
    android: 'PoiretOne-Regular, cursive, serif',
    web: "'Poiret One', cursive, -apple-system, sans-serif",
    default: 'cursive',
  }),
  // Bengali typographic family
  bengaliFontFamily: Platform.select({
    ios: 'HindSiliguri-Regular, -apple-system, sans-serif',
    android: 'HindSiliguri-Regular, sans-serif',
    web: "'Hind Siliguri', 'Anek Bangla', sans-serif",
    default: 'sans-serif',
  }),
};

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
} as const;

export const Radius = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  full: 9999,
  card: 10,       // Crisp reduced radius for cards
  button: 8,      // Crisp reduced radius for buttons
} as const;

export const Shadows = {
  soft: Platform.select({
    web: {
      boxShadow: '0 2px 10px -1px rgba(45, 30, 20, 0.06), 0 1px 4px -1px rgba(45, 30, 20, 0.03)',
    },
    default: {
      shadowColor: '#2D1E14',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 5,
      elevation: 2,
    },
  }),
  card: Platform.select({
    web: {
      boxShadow: '0 4px 16px -2px rgba(45, 30, 20, 0.08), 0 2px 6px -2px rgba(45, 30, 20, 0.03)',
    },
    default: {
      shadowColor: '#2D1E14',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
  }),
  floating: Platform.select({
    web: {
      boxShadow: '0 10px 28px -4px rgba(45, 30, 20, 0.18), 0 3px 10px -2px rgba(45, 30, 20, 0.06)',
    },
    default: {
      shadowColor: '#2D1E14',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.18,
      shadowRadius: 12,
      elevation: 6,
    },
  }),
};
