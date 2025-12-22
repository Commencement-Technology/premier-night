import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import { Typography } from '../Typography';
import { colors } from '@theme';
import { MovieCardProps } from './types';
import { styles } from './styles';

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <FastImage
                style={styles.poster}
                source={{
                    uri: movie.posterUrl,
                    priority: FastImage.priority.normal,
                }}
                resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.info}>
                <Typography variant="h3" numberOfLines={1}>
                    {movie.title}
                </Typography>
                <Typography variant="caption" color={colors.light.gray700}>
                    {movie.releaseDate}
                </Typography>
            </View>
        </TouchableOpacity>
    );
};
