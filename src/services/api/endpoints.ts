export const API_ENDPOINTS = {
    NOW_PLAYING: 'movie/now_playing',
    TRENDING_DAILY: 'trending/movie/day',
    UPCOMING: 'movie/upcoming',
    MOVIE_DETAILS: (id: string) => `movie/${id}`,
};
