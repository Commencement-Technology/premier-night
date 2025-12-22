import { DefaultTheme, Theme } from '@react-navigation/native';
import { colors } from '@theme';

export const navigationTheme: Theme = {
    ...DefaultTheme,
    dark: false,
    colors: {
        ...DefaultTheme.colors,
        primary: colors.light.primary,
        background: colors.light.background,
        card: colors.light.surface,
        text: colors.light.text,
        border: colors.light.border,
        notification: colors.light.primary,
    },
};
