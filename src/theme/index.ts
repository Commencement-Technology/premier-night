import { lightColors } from './lightColors';
import { darkColors } from './darkColors';

export const colors = {
  light: lightColors,
  dark: darkColors,
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 40,
};

export type ThemeType = typeof lightColors;
export type { ColorPalette } from './lightColors';
