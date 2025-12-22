import React from 'react';
import { ScrollView, View, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { ChevronLeft, Calendar, Clock, Plus, Check } from 'lucide-react-native';
import { useMovieDetails } from '@hooks';
import { Typography } from '@components';
import { colors, spacing } from '@theme';
import { STRINGS, MOCK_CAST } from '@constants';
import { useWatchlistStore } from '@store/watchlistStore';
import { DetailScreenProps } from './types';
import { styles } from './styles';

export const DetailScreen: React.FC<DetailScreenProps> = ({ route, navigation }) => {
    const { movieId } = route.params;
    const insets = useSafeAreaInsets();

    const { data: movie } = useMovieDetails(movieId);

    const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlistStore();
    const isSaved = isInWatchlist(movieId);

    if (!movie) return null;

    const handleWatchlistPress = () => {
        if (isSaved) {
            removeFromWatchlist(movie.id);
        } else {
            addToWatchlist(movie);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
                {/* Backdrop Section */}
                <View style={styles.backdropContainer}>
                    <FastImage
                        source={{ uri: movie.backdropUrl || movie.posterUrl }}
                        style={styles.backdrop}
                        resizeMode={FastImage.resizeMode.cover}
                    />
                    <LinearGradient
                        colors={[colors.light.transparent, colors.light.backgroundTransparent80, colors.light.background]}
                        style={styles.gradient}
                    />

                    <View style={styles.headerContent}>
                        <View style={styles.genresRow}>
                            {movie.genres.slice(0, 3).map((g) => (
                                <View key={g} style={styles.genreTag}>
                                    <Typography variant="caption" style={styles.genreText}>{g.toUpperCase()}</Typography>
                                </View>
                            ))}
                        </View>

                        <Typography variant="h1" style={styles.title}>{movie.title}</Typography>

                        <View style={styles.metadataRow}>
                            <Calendar size={14} color={colors.light.textSecondary} />
                            <Typography variant="caption" style={styles.metaText}>{movie.releaseDate.split('-')[0]}</Typography>

                            <View style={styles.dot} />

                            <Clock size={14} color={colors.light.textSecondary} />
                            <Typography variant="caption" style={styles.metaText}>{movie.duration || STRINGS.DEFAULT_DURATION}</Typography>

                            <View style={styles.dot} />

                            <Typography variant="caption" style={styles.metaText}>{STRINGS.RATING_PG13}</Typography>

                            <View style={{ flex: 1 }} />

                        </View>
                    </View>
                </View>

                {/* Body Content */}
                <View style={styles.body}>
                    <View style={styles.section}>
                        <Typography variant="h3" style={styles.sectionTitle}>{STRINGS.SYNOPSIS}</Typography>
                        <Typography variant="body" color={colors.light.textSecondary} style={styles.synopsis}>
                            {movie.synopsis}
                        </Typography>
                    </View>

                    <View style={styles.section}>
                        <Typography variant="h3" style={styles.sectionTitle}>{STRINGS.TOP_CAST}</Typography>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {MOCK_CAST.map(actor => (
                                <View key={actor.id} style={styles.castMember}>
                                    <FastImage source={{ uri: actor.image }} style={styles.avatar} />
                                    <Typography variant="caption" style={styles.actorName}>{actor.name}</Typography>
                                </View>
                            ))}
                        </ScrollView>
                    </View>

                    <View style={{ height: 100 }} />
                </View>
            </ScrollView>

            {/* Fixed Header Buttons */}
            <View style={[styles.navBar, { top: insets.top }]}>
                <TouchableOpacity style={styles.circleBtn} onPress={() => navigation.goBack()}>
                    <ChevronLeft color={colors.light.white} size={24} />
                </TouchableOpacity>
            </View>

            {/* Fixed Footer */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.s }]}>

                <TouchableOpacity
                    style={[styles.actionBtn, { backgroundColor: isSaved ? colors.light.surface : colors.light.primary }]}
                    onPress={handleWatchlistPress}
                >
                    {isSaved ? <Check color={colors.light.white} size={20} /> : <Plus color={colors.light.white} size={20} />}
                    <Typography variant="button" style={{ color: colors.light.white, marginLeft: 8 }}>
                        {isSaved ? STRINGS.IN_WATCHLIST : STRINGS.ADD_TO_WATCHLIST}
                    </Typography>
                </TouchableOpacity>
            </View>
        </View>
    );
};
