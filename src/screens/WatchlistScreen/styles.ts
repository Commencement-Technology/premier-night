import { StyleSheet } from 'react-native';
import { colors, spacing } from '@theme';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.light.background,
    },
    header: {
        paddingHorizontal: spacing.m,
        paddingVertical: spacing.m,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: colors.light.border,
    },
    subHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.m,
        paddingVertical: spacing.m,
    },
    listContent: {
        paddingHorizontal: spacing.m,
        paddingBottom: spacing.xl,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: colors.light.surface,
        borderRadius: spacing.s,
        padding: spacing.s,
        marginBottom: spacing.m,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.light.border,
    },
    poster: {
        width: 60,
        height: 90,
        borderRadius: 4,
        backgroundColor: colors.light.gray900,
    },
    info: {
        flex: 1,
        marginLeft: spacing.m,
        justifyContent: 'center',
    },
    title: {
        color: colors.light.text,
        marginBottom: spacing.xs,
    },
    deleteBtn: {
        padding: spacing.s,
    },
    emptyContainer: {
        marginTop: 100,
        alignItems: 'center',
    },
    emptyText: {
        marginBottom: spacing.s,
        color: colors.light.text,
    },
});
