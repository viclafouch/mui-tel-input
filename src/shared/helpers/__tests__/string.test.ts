import { describe, expect, it } from 'vitest'
import { removeOccurrence } from '@shared/helpers/string'

describe('helpers/string', () => {
  describe('removeOccurrence', () => {
    it('should remove the exact occurence', () => {
      const text1 = 'Hello world'
      const occurence = 'world'

      expect(removeOccurrence(text1, occurence)).not.toContain(occurence)
    })
  })
})
