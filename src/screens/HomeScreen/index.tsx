import React, { useState, useMemo } from 'react';
import {
    ActivityIndicator,
    FlatList,
    ListRenderItem,
    ScrollView,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search } from 'lucide-react-native';

import { MovieCard, Typography } from '@components';
import { STRINGS } from '@constants';
import { useNowPlayingMovies, useTrendingMovies } from '@hooks';
import { mapTMDBMovieToMovie } from '@services/api/mappers';
import { colors, spacing } from '@theme';
import { Movie, RootStackParamList } from '@types';

import { styles } from './styles';
import { HomeScreenProps } from './types';

export const HomeScreen: React.FC<HomeScreenProps> = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const {
        data: nowPlayingData,
        isLoading: loadingNowPlaying,
        fetchNextPage: fetchNextNowPlaying,
        hasNextPage: hasNextNowPlaying,
        isFetchingNextPage: isFetchingNextNowPlaying,
    } = useNowPlayingMovies();

    const {
        data: trendingData,
        isLoading: loadingTrending,
        fetchNextPage: fetchNextTrending,
        hasNextPage: hasNextTrending,
        isFetchingNextPage: isFetchingNextTrending,
    } = useTrendingMovies();

    const nowPlaying = useMemo(() => {
        return nowPlayingData?.pages.flatMap(page =>
            page.results.map(mapTMDBMovieToMovie)
        ) ?? [];
    }, [nowPlayingData]);

    const trending = useMemo(() => {
        return trendingData?.pages.flatMap(page =>
            page.results.map(mapTMDBMovieToMovie)
        ) ?? [];
    }, [trendingData]);

    const renderMovieItem: ListRenderItem<Movie> = ({ item }) => (
        <MovieCard
            movie={item}
            onPress={() => navigation.navigate('Detail', { movieId: item.id })}
        />
    );

    if (loadingNowPlaying || loadingTrending) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={colors.light.primary} />
            </View>
        );
    }

    const filterMovies = (movies: Movie[] | undefined) => {
        if (!movies) return [];
        if (!searchQuery) return movies;
        const lowerQuery = searchQuery.toLowerCase();
        return movies.filter(movie =>
            movie.title.toLowerCase().includes(lowerQuery) ||
            movie.genres.some(g => g.toLowerCase().includes(lowerQuery))
        );
    };

    const filteredNowPlaying = filterMovies(nowPlaying);
    const filteredTrending = filterMovies(trending);

    const renderFooter = (isFetching: boolean) => {
        if (!isFetching) return null;
        return (
            <View style={{ paddingHorizontal: spacing.m }}>
                <ActivityIndicator size="small" color={colors.light.primary} />
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Typography variant="h2">{STRINGS.APP_NAME}</Typography>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Search color={colors.light.textSecondary} size={20} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder={STRINGS.SEARCH_PLACEHOLDER}
                        placeholderTextColor={colors.light.textSecondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Typography variant="h3">{STRINGS.NOW_PLAYING}</Typography>
                        <TouchableOpacity>
                            <Typography variant="caption" color={colors.light.primary}>{STRINGS.VIEW_ALL}</Typography>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        horizontal
                        data={filteredNowPlaying}
                        renderItem={renderMovieItem}
                        keyExtractor={(item) => item.id}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.listContent}
                        onEndReached={() => {
                            if (hasNextNowPlaying && !isFetchingNextNowPlaying && !searchQuery) {
                                fetchNextNowPlaying();
                            }
                        }}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={renderFooter(isFetchingNextNowPlaying)}
                        ListEmptyComponent={<Typography variant="body" style={{ marginLeft: spacing.m, color: colors.light.textSecondary }}>{STRINGS.NO_MOVIES_FOUND}</Typography>}
                    />
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Typography variant="h3">{STRINGS.TRENDING}</Typography>
                        <TouchableOpacity>
                            <Typography variant="caption" color={colors.light.primary}>{STRINGS.VIEW_ALL}</Typography>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        horizontal
                        data={filteredTrending}
                        renderItem={renderMovieItem}
                        keyExtractor={(item) => item.id}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.listContent}
                        onEndReached={() => {
                            if (hasNextTrending && !isFetchingNextTrending && !searchQuery) {
                                fetchNextTrending();
                            }
                        }}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={renderFooter(isFetchingNextTrending)}
                        ListEmptyComponent={<Typography variant="body" style={{ marginLeft: spacing.m, color: colors.light.textSecondary }}>{STRINGS.NO_MOVIES_FOUND}</Typography>}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};
