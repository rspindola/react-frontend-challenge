/**
 * Environment variables configuration
 * All environment variables are validated at build time
 */

const getEnvVar = (key: string): string => {
  const value = import.meta.env[key]
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`)
  }
  return value
}

export const ENV = {
  TMDB_API_KEY: getEnvVar('VITE_TMDB_API_KEY'),
  TMDB_BASE_URL: getEnvVar('VITE_TMDB_BASE_URL'),
  TMDB_IMAGE_BASE_URL: getEnvVar('VITE_TMDB_IMAGE_BASE_URL'),
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const

// Type-safe environment variables
export type Environment = typeof ENV
