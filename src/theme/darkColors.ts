import { ColorPalette } from './lightColors';

// For now, dark theme uses the same colors as light theme
// since the app's primary design is already dark
export const darkColors: ColorPalette = {
    // Backgrounds
    background: '#12101F',
    surface: '#1F1D2B',

    // Text
    text: '#FFFFFF',
    textSecondary: '#A0A0A0',

    // Brand Colors
    primary: '#7B61FF',
    secondary: '#03DAC6',
    error: '#CF6679',

    // Grays
    gray900: '#333333',
    gray800: '#666666',
    gray700: '#888888',
    gray600: '#A0A0A0',
    gray500: '#CCCCCC',

    // Special Colors
    gold: '#FFD700',
    border: '#2A2835',
    disabled: '#CCCCCC',

    // Pure Colors
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',

    // Transparent Overlays
    whiteTransparent10: 'rgba(255, 255, 255, 0.1)',
    whiteTransparent15: 'rgba(255, 255, 255, 0.15)',
    whiteTransparent30: 'rgba(255, 255, 255, 0.3)',
    backgroundTransparent10: 'rgba(18, 16, 31, 0.1)',
    backgroundTransparent80: 'rgba(18, 16, 31, 0.8)',

    // Gradients
    gradientStart: '#9D59FF',
    gradientEnd: '#7B61FF',
};
