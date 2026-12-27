import { describe, expect, it } from 'vitest'
import { matchIsValidTel } from '@shared/helpers/valid-phone-number'

describe('helpers/valid-phone-number', () => {
  describe('matchIsValidTel', () => {
    it('should return false for an invalid value', () => {
      expect(matchIsValidTel('+33')).toBe(false)
    })

    it('should return true for a valid phone number', () => {
      expect(matchIsValidTel('+33639982635')).toBe(true)
    })

    it.each(['Call +33639982635 now', '+33639982635abc', 'tel:+33639982635'])(
      'should refuse the text around a number in %s',
      (text) => {
        expect(matchIsValidTel(text)).toBe(false)
      }
    )

    it('should accept an extension', () => {
      expect(matchIsValidTel('+1 213 373 4253 ext. 42')).toBe(true)
    })

    it('should return false for an excluded country', () => {
      expect(
        matchIsValidTel('+33639982635', {
          excludedCountries: ['FR']
        })
      ).toBe(false)
    })

    it('should return false for a non only country', () => {
      expect(
        matchIsValidTel('+33639982635', {
          onlyCountries: ['BE']
        })
      ).toBe(false)
    })

    it('should return false for a non continent', () => {
      expect(
        matchIsValidTel('+33639982635', {
          continents: ['NA']
        })
      ).toBe(false)
    })

    it('should return false for an invalid number with continent filter', () => {
      expect(
        matchIsValidTel('1', {
          continents: ['NA']
        })
      ).toBe(false)
    })
  })
})
