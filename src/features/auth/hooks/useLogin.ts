import { useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '../store/auth.store'
import type { LoginFormData } from '../schemas/login.schema'

/**
 * Hook for handling user login
 * Generates fictitious token and persists to store
 * Redirects to dashboard on success
 */
export function useLogin() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()

  const login = (credentials: LoginFormData) => {
    // Generate fictitious token using crypto.randomUUID()
    const token = crypto.randomUUID()
    
    // Persist to store (Zustand with persist middleware handles localStorage)
    setAuth(token, credentials.email)
    
    // Redirect to dashboard
    navigate({ to: '/dashboard' })
  }

  return { login }
}
