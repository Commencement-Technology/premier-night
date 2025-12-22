import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import {
    getNowPlayingMovies,
    getTrendingMovies,
    getUpcomingMovies,
    getMovieById
} from '@services/api';
import { queryKeys } from './keys';

export const useMovieDetails = (movieId: string, enabled: boolean = true) => {
    return useQuery({
        queryKey: queryKeys.movies.detail(movieId),
        queryFn: () => getMovieById(movieId),
        enabled: enabled && !!movieId,
        staleTime: 15 * 60 * 1000, // 15 minutes
        gcTime: 30 * 60 * 1000,   // 30 minutes
        retry: (failureCount, error) => {
            if (failureCount >= 3) return false;
            return true;
        },
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    });
};

export const useNowPlayingMovies = () => {
    return useInfiniteQuery({
        queryKey: queryKeys.movies.nowPlaying(),
        queryFn: ({ pageParam = 1 }) => getNowPlayingMovies(pageParam),
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.total_pages) {
                return lastPage.page + 1;
            }
            return undefined;
        },
        initialPageParam: 1,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};

export const useTrendingMovies = () => {
    return useInfiniteQuery({
        queryKey: queryKeys.movies.trending(),
        queryFn: ({ pageParam = 1 }) => getTrendingMovies(pageParam),
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.total_pages) {
                return lastPage.page + 1;
            }
            return undefined;
        },
        initialPageParam: 1,
        staleTime: 24 * 60 * 1000, // 24 hours - trending usually daily
    });
};

export const useUpcomingMovies = (page: number = 1) => {
    return useQuery({
        queryKey: queryKeys.movies.upcoming(page),
        queryFn: () => getUpcomingMovies(page),
        staleTime: 5 * 60 * 1000,
    });
};
