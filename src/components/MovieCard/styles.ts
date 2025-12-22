import { StyleSheet } from 'react-native';
import { spacing, colors } from '@theme';

export const styles = StyleSheet.create({
    container: {
        width: 140,
        marginRight: spacing.m,
    },
    poster: {
        width: 140,
        height: 210,
        borderRadius: spacing.s,
        marginBottom: spacing.xs,
        backgroundColor: colors.light.gray900,
    },
    info: {
        paddingHorizontal: spacing.xs / 2,
    },
});
