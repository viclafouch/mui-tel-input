import { describe, expect, it, vi } from 'vitest'
import { getDisplayNames } from '@shared/helpers/intl'

describe('helpers/intl', () => {
  describe('getDisplayNames', () => {
    it('should return an instanceof Intl.DisplayNames', () => {
      expect(getDisplayNames()).toBeInstanceOf(Intl.DisplayNames)
    })

    it('should return an instanceof Intl.DisplayNames in fr', () => {
      expect(getDisplayNames('fr').resolvedOptions().locale).toBe('fr')
    })

    it('should return an instanceof Intl.DisplayNames in english by default', () => {
      expect(getDisplayNames().resolvedOptions().locale).toBe('en')
    })

    it('should return an instanceof Intl.DisplayNames in english in fallback', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

      expect(getDisplayNames('toto').resolvedOptions().locale).toBe('en')
      expect(consoleSpy).toHaveBeenCalledTimes(1)

      consoleSpy.mockRestore()
    })
  })
})
