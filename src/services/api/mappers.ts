import { TMDBMovieResult } from '@services/api/types';
import { Movie } from '@types';
import { PUBLIC_TMDB_IMAGE_BASE_URL } from '@env';

export const mapTMDBMovieToMovie = (item: TMDBMovieResult): Movie => {
    return {
        id: item.id.toString(),
        title: item.title,
        posterUrl: item.poster_path
            ? `${PUBLIC_TMDB_IMAGE_BASE_URL}${item.poster_path}`
            : 'https://via.placeholder.com/500x750?text=No+Poster',
        backdropUrl: item.backdrop_path
            ? `https://image.tmdb.org/t/p/original${item.backdrop_path}`
            : undefined,
        releaseDate: item.release_date || 'Unknown',
        genres: item.genres ? item.genres.map((g) => g.name) : [],
        synopsis: item.overview || '',
        rating: item.vote_average || 0,
        duration: item.runtime ? `${Math.floor(item.runtime / 60)}h ${item.runtime % 60}m` : undefined,
    };
};
