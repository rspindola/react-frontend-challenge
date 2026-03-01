import { describe, it, expect } from 'vitest'
import { loginSchema } from './login.schema'

describe('Login Schema Validation', () => {
  describe('Email validation', () => {
    it('should accept valid email addresses', () => {
      const validEmails = [
        'user@example.com',
        'test.user@domain.co.uk',
        'admin+test@company.org',
      ]

      validEmails.forEach((email) => {
        const result = loginSchema.safeParse({
          email,
          password: 'password123',
        })
        expect(result.success).toBe(true)
      })
    })

    it('should reject invalid email formats', () => {
      const invalidEmails = [
        'notanemail',
        'missing@domain',
        '@nodomain.com',
        'spaces in@email.com',
        '',
      ]

      invalidEmails.forEach((email) => {
        const result = loginSchema.safeParse({
          email,
          password: 'password123',
        })
        expect(result.success).toBe(false)
        if (!result.success) {
          expect(result.error.issues[0]?.path).toContain('email')
        }
      })
    })

    it('should require email field', () => {
      const result = loginSchema.safeParse({
        password: 'password123',
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0]?.path).toContain('email')
      }
    })
  })

  describe('Password validation', () => {
    it('should accept passwords longer than 6 characters', () => {
      const validPasswords = [
        'password',
        '1234567',
        'longerPassword123',
        'a'.repeat(20),
      ]

      validPasswords.forEach((password) => {
        const result = loginSchema.safeParse({
          email: 'user@example.com',
          password,
        })
        expect(result.success).toBe(true)
      })
    })

    it('should reject passwords with 6 or fewer characters', () => {
      const invalidPasswords = ['123456', 'abc', '', 'a', '12']

      invalidPasswords.forEach((password) => {
        const result = loginSchema.safeParse({
          email: 'user@example.com',
          password,
        })
        expect(result.success).toBe(false)
        if (!result.success) {
          expect(result.error.issues[0]?.path).toContain('password')
        }
      })
    })

    it('should require password field', () => {
      const result = loginSchema.safeParse({
        email: 'user@example.com',
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0]?.path).toContain('password')
      }
    })
  })

  describe('Complete validation', () => {
    it('should accept valid login credentials', () => {
      const result = loginSchema.safeParse({
        email: 'curator@cinedash.com',
        password: 'securePassword',
      })
      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data.email).toBe('curator@cinedash.com')
        expect(result.data.password).toBe('securePassword')
      }
    })

    it('should reject when both fields are invalid', () => {
      const result = loginSchema.safeParse({
        email: 'invalid',
        password: '123',
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues.length).toBeGreaterThanOrEqual(2)
      }
    })
  })
})
