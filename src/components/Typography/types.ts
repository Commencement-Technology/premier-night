import { TextProps } from 'react-native';

export interface TypographyProps extends TextProps {
    variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'button';
    color?: string;
    weight?: 'regular' | 'medium' | 'bold';
}
