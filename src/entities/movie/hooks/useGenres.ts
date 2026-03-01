import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { movieService } from '../api/movie.service'
import type { GenresResponse } from '../model/types'

/**
 * Query keys for genres
 */
export const genreKeys = {
  all: ['genres'] as const,
  list: () => [...genreKeys.all, 'list'] as const,
}

/**
 * Hook to fetch all available movie genres
 * Genres are cached for a long time since they rarely change
 */
export function useGenres(
  options?: Omit<UseQueryOptions<GenresResponse>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: genreKeys.list(),
    queryFn: () => movieService.getGenres(),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours - genres rarely change
    gcTime: 1000 * 60 * 60 * 24 * 7, // 7 days
    ...options,
  })
}
