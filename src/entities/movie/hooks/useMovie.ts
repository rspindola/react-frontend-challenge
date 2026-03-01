import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { movieService } from '../api/movie.service'
import type { MovieDetails } from '../model/types'

/**
 * Query keys for individual movie details
 */
export const movieDetailKeys = {
  all: ['movie'] as const,
  detail: (id: number) => [...movieDetailKeys.all, id] as const,
}

/**
 * Hook to fetch detailed information about a specific movie
 */
export function useMovie(
  movieId: number,
  options?: Omit<UseQueryOptions<MovieDetails>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: movieDetailKeys.detail(movieId),
    queryFn: () => movieService.getMovieById(movieId),
    enabled: !!movieId && movieId > 0, // Only fetch if valid ID
    staleTime: 1000 * 60 * 10, // 10 minutes - movie details change infrequently
    ...options,
  })
}
