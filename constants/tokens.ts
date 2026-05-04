import { Platform, TextStyle, ViewStyle } from 'react-native';

const fontFamilySans = Platform.select({
  ios: 'Inter',
  android: 'Inter',
  default: 'System',
  web: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
});

const fontFamilyMono = Platform.select({
  ios: 'ui-monospace',
  android: 'monospace',
  default: 'monospace',
  web: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
});

const fontFamilyRounded = Platform.select({
  ios: 'ui-rounded',
  android: 'sans-serif',
  default: 'sans-serif',
  web: "'SF Pro Rounded', Inter, sans-serif",
});

export const palette = {
  neutral0: '#FFFFFF',
  neutral50: '#FAFAFB',
  neutral100: '#F4F6F9',
  neutral200: '#E4E6EB',
  neutral400: '#99A1AF',
  neutral500: '#6A7282',
  neutral700: '#364153',
  neutral900: '#16181D',
  black: '#0A0B0D',
  brandBlue: '#0066FF',
  brandBlueSoft: '#E8F0FF',
  brandCyan: '#00E0FF',
  brandPurple: '#9810FA',
  brandGreen: '#00A63E',
  brandOrange: '#FF6900',
};

export const semanticColors = {
  light: {
    text: palette.black,
    textMuted: palette.neutral500,
    textSubtle: palette.neutral400,
    background: palette.neutral50,
    surface: palette.neutral0,
    border: palette.neutral200,
    tint: palette.brandBlue,
    icon: palette.neutral500,
    tabIconDefault: palette.neutral400,
    tabIconSelected: palette.black,
  },
  dark: {
    text: '#ECEDEE',
    textMuted: '#A9B0BA',
    textSubtle: '#9BA1A6',
    background: '#101215',
    surface: '#151718',
    border: '#2A2F36',
    tint: '#FFFFFF',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#FFFFFF',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 16,
  xl: 24,
  pill: 9999,
} as const;

export const typography = {
  body: {
    fontFamily: fontFamilySans,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  } as TextStyle,
  bodyStrong: {
    fontFamily: fontFamilySans,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  } as TextStyle,
  bodyLarge: {
    fontFamily: fontFamilySans,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
  } as TextStyle,
  subtitle: {
    fontFamily: fontFamilySans,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '700',
  } as TextStyle,
  title: {
    fontFamily: fontFamilySans,
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '700',
    letterSpacing: -0.35,
  } as TextStyle,
  display: {
    fontFamily: fontFamilySans,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700',
    letterSpacing: -0.53,
  } as TextStyle,
  caption: {
    fontFamily: fontFamilySans,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
  } as TextStyle,
  overline: {
    fontFamily: fontFamilySans,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  } as TextStyle,
};

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  } as ViewStyle,
  primary: {
    shadowColor: palette.brandBlue,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  } as ViewStyle,
};

export const fonts = {
  sans: fontFamilySans,
  rounded: fontFamilyRounded,
  mono: fontFamilyMono,
};
