import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface WatchlistMovie {
  id: number
  title: string
  posterPath: string | null
  releaseDate: string
  voteAverage: number
  addedAt: string
}

interface WatchlistState {
  movies: WatchlistMovie[]
  addMovie: (movie: Omit<WatchlistMovie, 'addedAt'>) => void
  removeMovie: (movieId: number) => void
  isInWatchlist: (movieId: number) => boolean
  clearWatchlist: () => void
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      movies: [],
      addMovie: (movie) =>
        set((state) => ({
          movies: [
            ...state.movies,
            {
              ...movie,
              addedAt: new Date().toISOString(),
            },
          ],
        })),
      removeMovie: (movieId) =>
        set((state) => ({
          movies: state.movies.filter((m) => m.id !== movieId),
        })),
      isInWatchlist: (movieId) => {
        const state = get()
        return state.movies.some((m) => m.id === movieId)
      },
      clearWatchlist: () => set({ movies: [] }),
    }),
    {
      name: 'cinedash-watchlist',
    }
  )
)
