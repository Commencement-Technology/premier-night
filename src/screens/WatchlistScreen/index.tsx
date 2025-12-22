import React from 'react';
import { FlatList, View, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';
import { Trash2 } from 'lucide-react-native';
import { Typography } from '@components';
import { colors } from '@theme';
import { STRINGS } from '@constants';
import { useWatchlistStore } from '@store/watchlistStore';
import { WatchlistScreenProps } from './types';
import { styles } from './styles';

export const WatchlistScreen: React.FC<WatchlistScreenProps> = ({ navigation }) => {
    const { watchlist, removeFromWatchlist } = useWatchlistStore();

    const confirmDelete = (id: string) => {
        Alert.alert(
            STRINGS.REMOVE_FROM_WATCHLIST,
            STRINGS.CONFIRM_REMOVE_MESSAGE,
            [
                { text: STRINGS.CANCEL, style: "cancel" },
                { text: STRINGS.YES, style: "destructive", onPress: () => removeFromWatchlist(id) }
            ]
        );
    };

    const renderItem = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detail', { movieId: item.id })}
            activeOpacity={0.7}
        >
            <FastImage
                source={{ uri: item.posterUrl }}
                style={styles.poster}
                resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.info}>
                <Typography variant="h3" style={styles.title} numberOfLines={1}>
                    {item.title}
                </Typography>
                <Typography variant="caption" color={colors.light.textSecondary}>
                    {item.releaseDate} • {item.genres?.[0] || STRINGS.MOVIE}
                </Typography>
            </View>
            <TouchableOpacity
                onPress={() => confirmDelete(item.id)}
                style={styles.deleteBtn}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
                <Trash2 color={colors.light.textSecondary} size={20} />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <View style={styles.header}>
                <Typography variant="h2">{STRINGS.MY_WATCHLIST}</Typography>
            </View>

            <View style={styles.subHeader}>
                <Typography variant="body" color={colors.light.textSecondary}>
                    {watchlist.length} {STRINGS.FILMS}
                </Typography>
                <TouchableOpacity>
                    <Typography variant="body" color={colors.light.primary}>
                        {STRINGS.SORT_BY}
                    </Typography>
                </TouchableOpacity>
            </View>

            <FlatList
                data={watchlist}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={renderItem}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Typography variant="h3" style={styles.emptyText}>
                            {STRINGS.EMPTY_WATCHLIST}
                        </Typography>
                        <Typography variant="body" color={colors.light.textSecondary}>
                            {STRINGS.EMPTY_WATCHLIST_CTA}
                        </Typography>
                    </View>
                }
            />
        </SafeAreaView>
    );
};
