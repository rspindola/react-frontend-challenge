import { api } from '@/shared/lib/http-client'
import type {
  Movie,
  MovieDetails,
  MovieCredits,
  MovieVideos,
  PaginatedResponse,
  GenresResponse,
} from '../model/types'

/**
 * TMDB API Service
 * Provides methods to interact with The Movie Database API
 */

export interface MovieFilters {
  page?: number
  with_genres?: string
  primary_release_year?: number
  'vote_average.gte'?: number
  'vote_average.lte'?: number
  sort_by?: string
}

export const movieService = {
  /**
   * Get trending movies for the day
   */
  async getTrending(page = 1): Promise<PaginatedResponse<Movie>> {
    const response = await api.get<PaginatedResponse<Movie>>('/trending/movie/day', {
      params: { page },
    })
    return response.data
  },

  /**
   * Get popular movies
   */
  async getPopular(page = 1): Promise<PaginatedResponse<Movie>> {
    const response = await api.get<PaginatedResponse<Movie>>('/movie/popular', {
      params: { page },
    })
    return response.data
  },

  /**
   * Search movies by query string
   */
  async searchMovies(
    query: string,
    page = 1
  ): Promise<PaginatedResponse<Movie>> {
    const response = await api.get<PaginatedResponse<Movie>>('/search/movie', {
      params: {
        query,
        page,
        include_adult: false,
      },
    })
    return response.data
  },

  /**
   * Discover movies with filters
   */
  async discoverMovies(
    filters: MovieFilters = {}
  ): Promise<PaginatedResponse<Movie>> {
    const response = await api.get<PaginatedResponse<Movie>>('/discover/movie', {
      params: {
        page: 1,
        sort_by: 'popularity.desc',
        ...filters,
      },
    })
    return response.data
  },

  /**
   * Get all available genres
   */
  async getGenres(): Promise<GenresResponse> {
    const response = await api.get<GenresResponse>('/genre/movie/list')
    return response.data
  },

  /**
   * Get detailed information about a specific movie
   */
  async getMovieById(movieId: number): Promise<MovieDetails> {
    const response = await api.get<MovieDetails>(`/movie/${movieId}`)
    return response.data
  },

  /**
   * Get movie credits (cast and crew)
   */
  async getMovieCredits(movieId: number): Promise<MovieCredits> {
    const response = await api.get<MovieCredits>(`/movie/${movieId}/credits`)
    return response.data
  },

  /**
   * Get movie videos (trailers, teasers, etc.)
   */
  async getMovieVideos(movieId: number): Promise<MovieVideos> {
    const response = await api.get<MovieVideos>(`/movie/${movieId}/videos`)
    return response.data
  },
}
