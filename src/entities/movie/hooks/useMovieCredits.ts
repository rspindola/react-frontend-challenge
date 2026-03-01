import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { movieService } from '../api/movie.service'
import type { MovieCredits } from '../model/types'

/**
 * Query keys for movie credits
 */
export const creditsKeys = {
  all: ['credits'] as const,
  detail: (movieId: number) => [...creditsKeys.all, movieId] as const,
}

/**
 * Hook to fetch movie credits (cast and crew)
 */
export function useMovieCredits(
  movieId: number,
  options?: Omit<UseQueryOptions<MovieCredits>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: creditsKeys.detail(movieId),
    queryFn: () => movieService.getMovieCredits(movieId),
    enabled: !!movieId && movieId > 0, // Only fetch if valid ID
    staleTime: 1000 * 60 * 10, // 10 minutes
    ...options,
  })
}
