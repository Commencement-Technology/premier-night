export const STRINGS = {
    APP_NAME: 'Premiere Night',

    CANCEL: 'Cancel',
    YES: 'Yes',

    SEARCH_PLACEHOLDER: 'Search movies...',
    NOW_PLAYING: 'Now Playing',
    TRENDING: 'Trending',
    VIEW_ALL: 'VIEW ALL ›',
    NO_MOVIES_FOUND: 'No movies found',

    SYNOPSIS: 'Synopsis',
    TOP_CAST: 'Top Cast',
    ADD_TO_WATCHLIST: 'Add to Watchlist',
    IN_WATCHLIST: 'In Watchlist',
    WATCH_TRAILER: 'Watch Trailer',

    MY_WATCHLIST: 'My Watchlist',
    REMOVE_FROM_WATCHLIST: 'Remove from Watchlist',
    CONFIRM_REMOVE_MESSAGE: 'Are you sure you want to remove this movie?',
    FILMS: 'films',
    SORT_BY: 'Sort by',
    EMPTY_WATCHLIST: 'Your watchlist is empty',
    EMPTY_WATCHLIST_CTA: 'Go add some movies!',

    CURATORS_PICK: "CURATOR'S PICK",

    DEFAULT_GENRE: 'Drama',
    DEFAULT_YEAR: '2024',
    DEFAULT_DURATION: '2h 15m',
    RATING_PG13: 'PG-13',
    MOVIE: 'Movie',
} as const;

export type StringKeys = keyof typeof STRINGS;
