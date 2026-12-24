import { describe, expect, it } from 'vitest'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { DEFAULT_LANG } from '@shared/constants/lang'
import {
  filterCountries,
  sortAlphabeticallyCountryCodes
} from '@shared/helpers/country'
import { getDisplayNames } from '@shared/helpers/intl'

const COUNTRIES: readonly MuiTelInputCountry[] = ['BE', 'FR', 'US', 'VE']
const COUNTRIES_DISPLAY_NAME = getDisplayNames(DEFAULT_LANG)

const EU_AND_SA_COUNTRIES_COUNT = 67
const EXCLUDED_COUNTRIES_COUNT = 3

describe('helpers/country', () => {
  describe('filterCountries', () => {
    it('should return an array', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {})
      ).toBeInstanceOf(Array)
    })

    it('should return the exact same array when no filters options', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {})
      ).toStrictEqual(COUNTRIES)
    })

    it('should return the exact same array when filters options are empty', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          onlyCountries: [],
          excludedCountries: []
        })
      ).toStrictEqual(COUNTRIES)
    })

    it('should remove FR when exclude FR', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          excludedCountries: ['FR']
        })
      ).toStrictEqual(['BE', 'US', 'VE'])
    })

    it('should only contain FR when only FR', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          onlyCountries: ['FR']
        })
      ).toStrictEqual(['FR'])
    })

    it('should only contain BE when onlyCountries is BE and even exclude BE', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          onlyCountries: ['BE'],
          excludedCountries: ['BE']
        })
      ).toStrictEqual(['BE'])
    })

    it('should only contain EU and SA countries', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          continents: ['EU', 'SA']
        })
      ).toHaveLength(EU_AND_SA_COUNTRIES_COUNT)
    })

    it('should only contain EU and SA countries except excluded countries', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          continents: ['EU', 'SA'],
          excludedCountries: ['BE', 'FR', 'VE']
        })
      ).toHaveLength(EU_AND_SA_COUNTRIES_COUNT - EXCLUDED_COUNTRIES_COUNT)
    })

    it('should only contain onlyCountries even with continents filled', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          continents: ['EU', 'SA'],
          onlyCountries: ['BE', 'FR', 'VE']
        })
      ).toStrictEqual(['BE', 'FR', 'VE'])
    })
  })

  describe('sortAlphabeticallyCountryCodes', () => {
    it('should sort alphabetically by translated name', () => {
      const countries: MuiTelInputCountry[] = ['FR', 'BE', 'CA']
      const displayNames = new Intl.DisplayNames('fr', {
        type: 'region'
      })

      expect(
        sortAlphabeticallyCountryCodes(countries, displayNames)
      ).toStrictEqual(['BE', 'CA', 'FR'])
    })
  })
})
