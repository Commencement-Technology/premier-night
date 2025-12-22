import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

interface GradientViewProps {
    colors: string[];
    style?: any;
    children: React.ReactNode;
}

export const GradientView: React.FC<GradientViewProps> = ({ colors, style, children }) => {
    return (
        <LinearGradient colors={colors} style={style}>
            {children}
        </LinearGradient>
    );
};
