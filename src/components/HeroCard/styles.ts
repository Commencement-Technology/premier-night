import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing } from '@theme';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        height: 550,
        width: width,
        marginBottom: spacing.l,
        position: 'relative',
        backgroundColor: colors.light.background,
    },
    image: {
        ...StyleSheet.absoluteFillObject,
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
        top: '30%',
    },
    badge: {
        position: 'absolute',
        top: spacing.xl + 20,
        left: spacing.m,
        backgroundColor: colors.light.primary,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    badgeText: {
        color: colors.light.white,
        fontWeight: '700',
        fontSize: 10,
        letterSpacing: 1,
    },
    content: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: spacing.m,
    },
    title: {
        fontSize: 36,
        lineHeight: 42,
        marginBottom: spacing.xs,
    },
    metaRow: {
        flexDirection: 'row',
        marginBottom: spacing.s,
        alignItems: 'center',
    },
    synopsis: {
        marginBottom: spacing.l,
        lineHeight: 22,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    watchButton: {
        flex: 1,
        height: 52,
        backgroundColor: colors.light.white,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.m,
    },
    watchText: {
        color: colors.light.black,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    addButton: {
        width: 52,
        height: 52,
        backgroundColor: colors.light.whiteTransparent15,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.light.whiteTransparent30,
    },
});
