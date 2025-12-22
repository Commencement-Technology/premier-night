import { StyleSheet } from 'react-native';
import { colors, spacing } from '@theme';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.light.background,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingBottom: spacing.xl,
    },
    header: {
        padding: spacing.m,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.light.surface,
        marginHorizontal: spacing.m,
        marginBottom: spacing.l,
        paddingHorizontal: spacing.m,
        paddingVertical: spacing.s,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.light.whiteTransparent10,
    },
    searchInput: {
        flex: 1,
        marginLeft: spacing.s,
        color: colors.light.text,
        fontSize: 16,
    },
    section: {
        marginBottom: spacing.l,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.m,
        marginBottom: spacing.m,
    },
    listContent: {
        paddingHorizontal: spacing.m,
    },
});
