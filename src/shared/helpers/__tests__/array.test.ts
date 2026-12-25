import { describe, expect, it } from 'vitest'
import { getFirstIntersection, matchIsArray } from '@shared/helpers/array'

describe('helpers/array', () => {
  describe('matchIsArray', () => {
    it('should return a true for an array', () => {
      expect(matchIsArray([2])).toBe(true)
    })

    it.each([{ value: {} }, { value: '' }, { value: null }])(
      'should return false for `$value`',
      ({ value }) => {
        expect(matchIsArray(value)).toBe(false)
      }
    )
  })

  describe('getFirstIntersection', () => {
    it('should return null', () => {
      expect(getFirstIntersection([2], [])).toBeNull()
    })
  })
})
