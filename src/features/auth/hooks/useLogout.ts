import { useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '../store/auth.store'

/**
 * Hook for handling user logout
 * Clears auth store and redirects to login
 */
export function useLogout() {
  const navigate = useNavigate()
  const { clearAuth } = useAuthStore()

  const logout = () => {
    // Clear auth store (Zustand with persist middleware handles localStorage)
    clearAuth()
    
    // Redirect to login
    navigate({ to: '/login' })
  }

  return { logout }
}
