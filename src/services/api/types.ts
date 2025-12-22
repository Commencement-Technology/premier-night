export interface TMDBMovieResult {
    id: number;
    title: string;
    poster_path: string | null;
    backdrop_path: string | null;
    release_date: string;
    genres?: { id: number; name: string }[];
    genre_ids?: number[];
    overview: string;
    vote_average: number;
    runtime?: number;
}

export interface MovieListResponse {
    page: number;
    results: TMDBMovieResult[];
    total_pages: number;
    total_results: number;
}
