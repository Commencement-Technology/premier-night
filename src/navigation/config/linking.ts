import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from '@types';

export const linking: LinkingOptions<RootStackParamList> = {
    prefixes: ['premierenight://', 'https://premierenight.com'],
    config: {
        screens: {
            Home: {
                screens: {
                    Home: 'home',
                    Watchlist: 'watchlist',
                }
            },
            Detail: 'movie/:movieId',
            Watchlist: 'watchlist-modal',
        },
    },
};
