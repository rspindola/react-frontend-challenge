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
    .min(1, 'E-mail é obrigatório')
    .email('Formato de e-mail inválido'),
  password: z
    .string()
    .min(1, 'Senha é obrigatória')
    .min(7, 'A senha deve ter mais de 6 caracteres'),
})

export type LoginFormData = z.infer<typeof loginSchema>
