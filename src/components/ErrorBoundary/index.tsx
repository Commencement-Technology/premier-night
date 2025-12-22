import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing } from '@theme';

interface ErrorFallbackProps {
    error: Error;
    resetError: () => void;
}

export const ErrorFallback: React.FC<ErrorFallbackProps> = ({ error, resetError }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Oops! Something went wrong</Text>
            <Text style={styles.message}>
                {__DEV__
                    ? error.message
                    : 'We encountered an unexpected error. Please try again.'}
            </Text>
            <TouchableOpacity style={styles.button} onPress={resetError}>
                <Text style={styles.buttonText}>Try Again</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.light.background,
        padding: spacing.xl,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.light.text,
        marginBottom: spacing.m,
        textAlign: 'center',
    },
    message: {
        fontSize: 16,
        color: colors.light.textSecondary,
        textAlign: 'center',
        marginBottom: spacing.xl,
        lineHeight: 24,
    },
    button: {
        backgroundColor: colors.light.primary,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.m,
        borderRadius: 8,
    },
    buttonText: {
        color: colors.light.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
