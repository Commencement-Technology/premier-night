import { NavigatorScreenParams } from '@react-navigation/native';

export interface Movie {
    id: string;
    title: string;
    posterUrl: string;
    backdropUrl?: string;
    releaseDate: string;
    genres: string[];
    synopsis: string;
    rating?: number;
    duration?: string;
}

export type TabParamList = {
    Home: undefined;
    Watchlist: undefined;
};

export type RootStackParamList = {
    Home: NavigatorScreenParams<TabParamList>;
    Detail: { movieId: string };
    Watchlist: undefined;
};

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}
