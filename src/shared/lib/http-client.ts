import axios, { AxiosInstance, AxiosError } from 'axios'
import { ENV } from '@/shared/constants/env'

/**
 * HTTP client for TMDB API requests
 * Configured with base URL, API key interceptor, and global error handling
 */
class HttpClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: ENV.TMDB_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors(): void {
    // Request interceptor: Add API key to all requests
    this.client.interceptors.request.use(
      (config) => {
        config.params = {
          ...config.params,
          api_key: ENV.TMDB_API_KEY,
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )

    // Response interceptor: Handle global errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        // Log errors in development
        if (ENV.isDevelopment) {
          console.error('API Error:', {
            url: error.config?.url,
            method: error.config?.method,
            status: error.response?.status,
            message: error.message,
          })
        }

        // Handle specific error cases
        if (error.response) {
          const status = error.response.status
          
          switch (status) {
            case 401:
              console.error('Invalid API key or unauthorized')
              break
            case 404:
              console.error('Resource not found')
              break
            case 429:
              console.error('Rate limit exceeded')
              break
            case 500:
            case 502:
            case 503:
              console.error('Server error')
              break
            default:
              console.error('API request failed')
          }
        } else if (error.request) {
          console.error('No response received from API')
        } else {
          console.error('Error setting up request')
        }

        return Promise.reject(error)
      }
    )
  }

  public getInstance(): AxiosInstance {
    return this.client
  }
}

// Export singleton instance
const httpClient = new HttpClient()
export const api = httpClient.getInstance()
