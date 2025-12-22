import React from 'react';
import { TouchableOpacity, ActivityIndicator } from 'react-native';
import { colors } from '@theme';
import { Typography } from '../Typography';
import { ButtonProps } from './types';
import { styles } from './styles';

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    loading = false,
    disabled = false,
}) => {
    const getBackgroundColor = () => {
        if (disabled) return colors.light.disabled;
        switch (variant) {
            case 'primary': return colors.light.primary;
            case 'secondary': return colors.light.secondary;
            case 'outline': return colors.light.transparent;
            default: return colors.light.primary;
        }
    };

    const getTextColor = () => {
        if (variant === 'outline') return colors.light.primary;
        return colors.light.white;
    };

    return (
        <TouchableOpacity
            style={[
                styles.container,
                {
                    backgroundColor: getBackgroundColor(),
                    borderWidth: variant === 'outline' ? 1 : 0,
                    borderColor: colors.light.primary,
                }
            ]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <Typography variant="button" style={{ color: getTextColor() }}>
                    {title}
                </Typography>
            )}
        </TouchableOpacity>
    );
};
