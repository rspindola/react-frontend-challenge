import { renderHook, act } from '@testing-library/react'
import { useDebounce } from './useDebounce'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('should return the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 400))
    expect(result.current).toBe('initial')
  })

  it('should debounce string value changes with default 400ms delay', async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 400),
      { initialProps: { value: 'initial' } }
    )

    expect(result.current).toBe('initial')

    // Update value
    act(() => {
      rerender({ value: 'updated' })
    })

    // Value should not update immediately
    expect(result.current).toBe('initial')

    // Fast-forward time by 400ms
    await act(async () => {
      vi.advanceTimersByTime(400)
    })

    expect(result.current).toBe('updated')
  })

  it('should cancel previous timeout when value changes rapidly', async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 400),
      { initialProps: { value: 'initial' } }
    )

    // First change
    act(() => {
      rerender({ value: 'change1' })
    })
    
    await act(async () => {
      vi.advanceTimersByTime(200)
    })

    // Second change before first timeout completes
    act(() => {
      rerender({ value: 'change2' })
    })
    
    await act(async () => {
      vi.advanceTimersByTime(200)
    })

    // Third change
    act(() => {
      rerender({ value: 'final' })
    })

    // After 400ms from last change
    await act(async () => {
      vi.advanceTimersByTime(400)
    })

    expect(result.current).toBe('final')
  })

  it('should support custom delay', async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 1000),
      { initialProps: { value: 'initial' } }
    )

    act(() => {
      rerender({ value: 'updated' })
    })

    // Should not update after 400ms (default)
    await act(async () => {
      vi.advanceTimersByTime(400)
    })
    expect(result.current).toBe('initial')

    // Should update after 1000ms total (600ms more)
    await act(async () => {
      vi.advanceTimersByTime(600)
    })
    expect(result.current).toBe('updated')
  })

  it('should work with number values', async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 400),
      { initialProps: { value: 0 } }
    )

    expect(result.current).toBe(0)

    act(() => {
      rerender({ value: 42 })
    })

    await act(async () => {
      vi.advanceTimersByTime(400)
    })

    expect(result.current).toBe(42)
  })

  it('should work with object values', async () => {
    const initialObj = { name: 'John' }
    const updatedObj = { name: 'Jane' }

    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 400),
      { initialProps: { value: initialObj } }
    )

    expect(result.current).toBe(initialObj)

    act(() => {
      rerender({ value: updatedObj })
    })

    await act(async () => {
      vi.advanceTimersByTime(400)
    })

    expect(result.current).toBe(updatedObj)
  })

  it('should handle empty string values', async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 400),
      { initialProps: { value: 'searching' } }
    )

    act(() => {
      rerender({ value: '' })
    })

    await act(async () => {
      vi.advanceTimersByTime(400)
    })

    expect(result.current).toBe('')
  })

  it('should handle undefined values', async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 400),
      { initialProps: { value: 'value' as string | undefined } }
    )

    act(() => {
      rerender({ value: undefined })
    })

    await act(async () => {
      vi.advanceTimersByTime(400)
    })

    expect(result.current).toBe(undefined)
  })
})
