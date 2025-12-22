import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing } from '@theme';

const { width, height } = Dimensions.get('window');

const absoluteFill = {
    position: 'absolute' as const,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.light.background,
    },
    backdropContainer: {
        height: height * 0.55,
        width: '100%',
        position: 'relative',
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...absoluteFill,
    },
    gradient: {
        ...absoluteFill,
        top: '20%',
    },
    headerContent: {
        paddingHorizontal: spacing.m,
        paddingBottom: spacing.l,
    },
    navBar: {
        position: 'absolute',
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.m,
    },
    circleBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.light.whiteTransparent10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    genresRow: {
        flexDirection: 'row',
        marginBottom: spacing.s,
    },
    genreTag: {
        borderWidth: 1,
        borderColor: colors.light.whiteTransparent30,
        borderRadius: 100,
        paddingHorizontal: 12,
        paddingVertical: 4,
        marginRight: 8,
    },
    genreText: {
        fontSize: 10,
        fontWeight: '600',
    },
    title: {
        fontSize: 32,
        lineHeight: 40,
        marginBottom: spacing.s,
    },
    metadataRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaText: {
        marginLeft: 6,
        marginRight: 6,
        color: colors.light.gray500,
    },
    dot: {
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: colors.light.gray800,
        marginHorizontal: 4,
    },
    trailerBtn: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    trailerText: {
        color: colors.light.primary,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    body: {
        paddingHorizontal: spacing.m,
    },
    section: {
        marginBottom: spacing.l,
    },
    sectionTitle: {
        marginBottom: spacing.m,
    },
    synopsis: {
        lineHeight: 24,
    },
    castMember: {
        marginRight: spacing.m,
        alignItems: 'center',
        width: 70,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginBottom: 8,
        backgroundColor: colors.light.gray900,
    },
    actorName: {
        textAlign: 'center',
        fontSize: 11,
    },
    reviewCard: {
        backgroundColor: colors.light.surface,
        borderRadius: 16,
        padding: spacing.m,
        marginBottom: spacing.l,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.m,
    },
    reviewContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    barsContainer: {
        flex: 1,
        marginLeft: spacing.l,
    },
    barRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    barTrack: {
        flex: 1,
        height: 4,
        backgroundColor: colors.light.gray900,
        borderRadius: 2,
        marginLeft: 8,
    },
    barFill: {
        height: '100%',
        backgroundColor: colors.light.primary,
        borderRadius: 2,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.light.background,
        borderTopWidth: 1,
        borderTopColor: colors.light.border,
        flexDirection: 'row',
        padding: spacing.m,
        alignItems: 'center',
    },
    footerIconBtn: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: colors.light.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.m,
    },
    actionBtn: {
        flex: 1,
        height: 48,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
});
