/**
 * TMDB API TypeScript type definitions
 * All types are strict - no 'any' types
 */

/**
 * Genre entity from TMDB
 */
export interface Genre {
  id: number
  name: string
}

/**
 * Basic movie entity from TMDB listings
 */
export interface Movie {
  id: number
  title: string
  original_title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  popularity: number
  adult: boolean
  genre_ids: number[]
  original_language: string
  video: boolean
}

/**
 * Cast member from movie credits
 */
export interface Cast {
  id: number
  name: string
  character: string
  profile_path: string | null
  cast_id: number
  credit_id: string
  order: number
  gender: number | null
  known_for_department: string
}

/**
 * Crew member from movie credits
 */
export interface Crew {
  id: number
  name: string
  job: string
  department: string
  profile_path: string | null
  credit_id: string
  gender: number | null
}

/**
 * Movie credits response
 */
export interface MovieCredits {
  id: number
  cast: Cast[]
  crew: Crew[]
}

/**
 * Video/trailer entity from TMDB
 */
export interface Video {
  id: string
  iso_639_1: string
  iso_3166_1: string
  key: string
  name: string
  site: string
  size: number
  type: string
  official: boolean
  published_at: string
}

/**
 * Videos response
 */
export interface MovieVideos {
  id: number
  results: Video[]
}

/**
 * Production company
 */
export interface ProductionCompany {
  id: number
  logo_path: string | null
  name: string
  origin_country: string
}

/**
 * Production country
 */
export interface ProductionCountry {
  iso_3166_1: string
  name: string
}

/**
 * Spoken language
 */
export interface SpokenLanguage {
  english_name: string
  iso_639_1: string
  name: string
}

/**
 * Detailed movie entity from TMDB movie detail endpoint
 */
export interface MovieDetails {
  id: number
  title: string
  original_title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  popularity: number
  adult: boolean
  original_language: string
  video: boolean
  budget: number
  revenue: number
  runtime: number | null
  status: string
  tagline: string | null
  homepage: string | null
  imdb_id: string | null
  genres: Genre[]
  production_companies: ProductionCompany[]
  production_countries: ProductionCountry[]
  spoken_languages: SpokenLanguage[]
  belongs_to_collection: {
    id: number
    name: string
    poster_path: string | null
    backdrop_path: string | null
  } | null
}

/**
 * Paginated response wrapper for movie lists
 */
export interface PaginatedResponse<T> {
  page: number
  results: T[]
  total_pages: number
  total_results: number
}

/**
 * Genres list response
 */
export interface GenresResponse {
  genres: Genre[]
}

/**
 * Common TMDB API error response
 */
export interface TMDBError {
  status_code: number
  status_message: string
  success: boolean
}
