import { afterEach, describe, expect, it, vi } from 'vitest'
import { useMismatchProps } from '@shared/hooks/use-mismatch-props'
import { renderHook } from '@testing-library/react'

describe('hooks/useMismatchProps', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should log.error when default country is included in excludedCountries', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    renderHook(() => {
      useMismatchProps({
        value: '',
        defaultCountry: 'FR',
        excludedCountries: ['FR']
      })
    })

    expect(consoleSpy).toHaveBeenCalledTimes(1)
  })

  it('should log.error when onlyCoutries AND excludedCountries include the same country', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    renderHook(() => {
      useMismatchProps({
        value: '',
        onlyCountries: ['FR'],
        excludedCountries: ['FR']
      })
    })

    expect(consoleSpy).toHaveBeenCalledTimes(1)
  })

  it('should log.error when onlyCountries does not include the default country', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    renderHook(() => {
      useMismatchProps({
        value: '',
        defaultCountry: 'FR',
        onlyCountries: ['BE', 'VE']
      })
    })

    expect(consoleSpy).toHaveBeenCalledTimes(1)
  })

  it('should log.error when continents do not include the default country', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    renderHook(() => {
      useMismatchProps({
        value: '',
        defaultCountry: 'FR',
        continents: ['NA']
      })
    })

    expect(consoleSpy).toHaveBeenCalledTimes(1)
  })
})
