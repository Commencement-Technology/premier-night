import { create } from 'zustand';
import { createJSONStorage, persist, devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { Movie } from '@types';
import { mmkvStorage } from '../services/storage';

interface WatchlistState {
    watchlist: Movie[];
    addToWatchlist: (movie: Movie) => void;
    removeFromWatchlist: (movieId: string) => void;
    isInWatchlist: (movieId: string) => boolean;
    clearWatchlist: () => void;
    getWatchlistCount: () => number;
}

const isDev = __DEV__;

export const useWatchlistStore = create<WatchlistState>()(
    devtools(
        persist(
            immer((set, get) => ({
                watchlist: [],

                addToWatchlist: (movie) => {
                    try {
                        set((state) => {
                            if (!state.watchlist.some((m) => m.id === movie.id)) {
                                state.watchlist.push(movie);
                                if (isDev) {
                                    console.log('[Watchlist] Added:', movie.title);
                                }
                            }
                        });
                    } catch (error) {
                        if (isDev) {
                            console.error('[Watchlist] Error adding movie:', error);
                        }
                    }
                },

                removeFromWatchlist: (movieId) => {
                    try {
                        set((state) => {
                            const index = state.watchlist.findIndex((m) => m.id === movieId);
                            if (index !== -1) {
                                const removed = state.watchlist[index];
                                state.watchlist.splice(index, 1);
                                if (isDev) {
                                    console.log('[Watchlist] Removed:', removed.title);
                                }
                            }
                        });
                    } catch (error) {
                        if (isDev) {
                            console.error('[Watchlist] Error removing movie:', error);
                        }
                    }
                },

                isInWatchlist: (movieId) => {
                    return get().watchlist.some((m) => m.id === movieId);
                },

                clearWatchlist: () => {
                    try {
                        set({ watchlist: [] });
                        if (isDev) {
                            console.log('[Watchlist] Cleared all movies');
                        }
                    } catch (error) {
                        if (isDev) {
                            console.error('[Watchlist] Error clearing watchlist:', error);
                        }
                    }
                },

                getWatchlistCount: () => {
                    return get().watchlist.length;
                },
            })),
            {
                name: 'watchlist-storage',
                storage: createJSONStorage(() => mmkvStorage),
                onRehydrateStorage: () => (state, error) => {
                    if (error) {
                        if (isDev) {
                            console.error('[Watchlist] Hydration error:', error);
                        }
                    } else if (isDev && state) {
                        console.log('[Watchlist] Hydrated with', state.watchlist.length, 'movies');
                    }
                },
            }
        ),
        {
            enabled: isDev,
            name: 'WatchlistStore',
        }
    )
);

export const selectWatchlist = (state: WatchlistState) => state.watchlist;
export const selectWatchlistCount = (state: WatchlistState) => state.watchlist.length;
export const selectIsInWatchlist = (movieId: string) => (state: WatchlistState) =>
    state.isInWatchlist(movieId);
