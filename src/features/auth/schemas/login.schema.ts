import { z } from 'zod'

/**
 * Login form validation schema
 * Requirements:
 * - Email: Must be valid email format
 * - Password: Must be longer than 6 characters
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email format'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(7, 'Password must be longer than 6 characters'),
})

export type LoginFormData = z.infer<typeof loginSchema>
