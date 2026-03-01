import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { movieService } from '../api/movie.service'
import type { MovieVideos } from '../model/types'

/**
 * Query keys for movie videos
 */
export const videoKeys = {
  all: ['videos'] as const,
  detail: (movieId: number) => [...videoKeys.all, movieId] as const,
}

/**
 * Hook to fetch movie videos (trailers, teasers, etc.)
 */
export function useMovieVideos(
  movieId: number,
  options?: Omit<UseQueryOptions<MovieVideos>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: videoKeys.detail(movieId),
    queryFn: () => movieService.getMovieVideos(movieId),
    enabled: !!movieId && movieId > 0, // Only fetch if valid ID
    staleTime: 1000 * 60 * 10, // 10 minutes
    ...options,
  })
}
