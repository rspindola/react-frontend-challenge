import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { movieService, type MovieFilters } from '../api/movie.service'
import type { Movie, PaginatedResponse } from '../model/types'

/**
 * Query keys for movie-related queries
 */
export const movieKeys = {
  all: ['movies'] as const,
  lists: () => [...movieKeys.all, 'list'] as const,
  list: (filters: MovieFilters) => [...movieKeys.lists(), filters] as const,
  trending: (page: number) => [...movieKeys.all, 'trending', page] as const,
  popular: (page: number) => [...movieKeys.all, 'popular', page] as const,
  search: (query: string, page: number) => [...movieKeys.all, 'search', query, page] as const,
  discover: (filters: MovieFilters) => [...movieKeys.all, 'discover', filters] as const,
}

/**
 * Hook to fetch trending movies
 */
export function useTrendingMovies(
  page = 1,
  options?: Omit<UseQueryOptions<PaginatedResponse<Movie>>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: movieKeys.trending(page),
    queryFn: () => movieService.getTrending(page),
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  })
}

/**
 * Hook to fetch popular movies
 */
export function usePopularMovies(
  page = 1,
  options?: Omit<UseQueryOptions<PaginatedResponse<Movie>>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: movieKeys.popular(page),
    queryFn: () => movieService.getPopular(page),
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  })
}

/**
 * Hook to search movies
 */
export function useSearchMovies(
  query: string,
  page = 1,
  options?: Omit<UseQueryOptions<PaginatedResponse<Movie>>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: movieKeys.search(query, page),
    queryFn: () => movieService.searchMovies(query, page),
    enabled: query.length > 0, // Only search if query is not empty
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  })
}

/**
 * Hook to discover movies with filters
 */
export function useDiscoverMovies(
  filters: MovieFilters = {},
  options?: Omit<UseQueryOptions<PaginatedResponse<Movie>>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: movieKeys.discover(filters),
    queryFn: () => movieService.discoverMovies(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  })
}
