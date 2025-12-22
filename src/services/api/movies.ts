import apiClient from './client';
import { API_ENDPOINTS } from './endpoints';
import { MovieListResponse, TMDBMovieResult } from './types';
import { Movie } from '@types';
import { mapTMDBMovieToMovie } from './mappers';

export const getNowPlayingMovies = async (page: number = 1): Promise<MovieListResponse> => {
    try {
        const response = await apiClient.get<MovieListResponse>(API_ENDPOINTS.NOW_PLAYING, {
            params: { page },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching now playing:', error);
        throw error;
    }
};

export const getTrendingMovies = async (page: number = 1): Promise<MovieListResponse> => {
    try {
        const response = await apiClient.get<MovieListResponse>(API_ENDPOINTS.TRENDING_DAILY, {
            params: { page },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching trending:', error);
        throw error;
    }
};

export const getMovieById = async (id: string): Promise<Movie | undefined> => {
    try {
        const response = await apiClient.get<TMDBMovieResult>(API_ENDPOINTS.MOVIE_DETAILS(id));
        return mapTMDBMovieToMovie(response.data);
    } catch (error) {
        console.error(`Error fetching movie details for ${id}:`, error);
        return undefined;
    }
};

export const getUpcomingMovies = async (page: number = 1): Promise<MovieListResponse> => {
    try {
        const response = await apiClient.get<MovieListResponse>(API_ENDPOINTS.UPCOMING, {
            params: { page },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching upcoming movies:", error);
        throw error;
    }
};
