export const queryKeys = {
    movies: {
        all: ['movies'] as const,
        nowPlaying: () => [...queryKeys.movies.all, 'nowPlaying'] as const,
        trending: () => [...queryKeys.movies.all, 'trending'] as const,
        upcoming: (page: number) => [...queryKeys.movies.all, 'upcoming', page] as const,
        detail: (movieId: string) => [...queryKeys.movies.all, 'detail', movieId] as const,
    },
};
