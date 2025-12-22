import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { Play, Plus, Check } from 'lucide-react-native';
import { colors } from '@theme';
import { STRINGS } from '@constants';
import { useWatchlistStore } from '@store/watchlistStore';

import { Typography } from '../Typography';
import { HeroCardProps } from './types';
import { styles } from './styles';

export const HeroCard: React.FC<HeroCardProps> = ({ movie, onPress }) => {
    const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlistStore();
    const isSaved = isInWatchlist(movie?.id);

    const handleWatchlist = (e: any) => {
        e.stopPropagation();
        isSaved ? removeFromWatchlist(movie?.id) : addToWatchlist(movie);
    };

    return (
        <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
            <View style={styles.container}>
                <FastImage
                    source={{ uri: movie.posterUrl }}
                    style={styles.image}
                    resizeMode={FastImage.resizeMode.cover}
                />

                {/* Gradient Overlay */}
                <LinearGradient
                    colors={[colors.light.backgroundTransparent10, colors.light.background]}
                    style={styles.gradient}
                />

                {/* Badge */}
                <View style={styles.badge}>
                    <Typography variant="caption" style={styles.badgeText}>{STRINGS.CURATORS_PICK}</Typography>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    <Typography variant="h1" style={styles.title} numberOfLines={2}>
                        {movie.title}
                    </Typography>

                    <View style={styles.metaRow}>
                        <Typography variant="caption" color={colors.light.textSecondary}>
                            {movie.releaseDate?.split('-')[0] || STRINGS.DEFAULT_YEAR}
                        </Typography>
                        <Typography variant="caption" color={colors.light.textSecondary}> • </Typography>
                        <Typography variant="caption" color={colors.light.textSecondary}>
                            {movie.genres?.[0] || STRINGS.DEFAULT_GENRE}
                        </Typography>
                        <Typography variant="caption" color={colors.light.textSecondary}> • </Typography>
                        <Typography variant="caption" style={{ color: colors.light.gold }}>
                            ★ {movie.rating?.toFixed(1) || '0.0'}
                        </Typography>
                    </View>

                    <Typography variant="body" style={styles.synopsis} numberOfLines={2} color={colors.light.textSecondary}>
                        {movie.synopsis}
                    </Typography>

                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.watchButton}>
                            <Play size={16} color={colors.light.black} fill={colors.light.black} />
                            <Typography variant="button" style={styles.watchText}>{STRINGS.WATCH_TRAILER}</Typography>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.addButton} onPress={handleWatchlist}>
                            {isSaved ? <Check size={20} color={colors.light.white} /> : <Plus size={20} color={colors.light.white} />}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};
