import React from 'react';
import { Text } from 'react-native';
import { colors } from '@theme';
import { TypographyProps } from './types';
import { styles } from './styles';

export const Typography: React.FC<TypographyProps> = ({
    children,
    style,
    variant = 'body',
    color = colors.light.text,
    weight = 'regular',
    ...props
}) => {
    return (
        <Text style={[styles[variant], { color }, styles[weight], style]} {...props}>
            {children}
        </Text>
    );
};
