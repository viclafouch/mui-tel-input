import { describe, expect, it } from 'vitest'
import { ISO_CODES, type MuiTelInputCountry } from '@shared/constants/countries'
import { DEFAULT_LANG } from '@shared/constants/lang'
import { filterCountries } from '@shared/helpers/country'
import { getDisplayNames } from '@shared/helpers/intl'

const COUNTRIES: readonly MuiTelInputCountry[] = ['BE', 'FR', 'US', 'VE']
const COUNTRIES_DISPLAY_NAME = getDisplayNames(DEFAULT_LANG)

const EU_AND_SA_COUNTRIES_COUNT = 67
const EXCLUDED_COUNTRIES_COUNT = 3

describe('helpers/country', () => {
  describe('filterCountries', () => {
    it('should return the exact same array when no filters options', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {})
      ).toStrictEqual(COUNTRIES)
    })

    it('should only contain BE when onlyCountries is BE and even exclude BE', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          onlyCountries: ['BE'],
          excludedCountries: ['BE']
        })
      ).toStrictEqual(['BE'])
    })

    it('should only contain EU and SA countries except excluded countries', () => {
      expect(
        filterCountries(ISO_CODES, COUNTRIES_DISPLAY_NAME, {
          continents: ['EU', 'SA'],
          excludedCountries: ['BE', 'FR', 'VE']
        })
      ).toHaveLength(EU_AND_SA_COUNTRIES_COUNT - EXCLUDED_COUNTRIES_COUNT)
    })

    it('should list every country of the world with every continent', () => {
      expect(
        filterCountries(ISO_CODES, COUNTRIES_DISPLAY_NAME, {
          continents: ['AF', 'AS', 'EU', 'NA', 'OC', 'SA']
        })
      ).toHaveLength(ISO_CODES.length)
    })

    it('should only contain onlyCountries even with continents filled', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          continents: ['EU', 'SA'],
          onlyCountries: ['BE', 'FR', 'VE']
        })
      ).toStrictEqual(['BE', 'FR', 'VE'])
    })

    it('should put the preferred countries that are accepted first', () => {
      expect(
        filterCountries(COUNTRIES, COUNTRIES_DISPLAY_NAME, {
          preferredCountries: ['VE', 'US', 'FR'],
          excludedCountries: ['US']
        })
      ).toStrictEqual(['VE', 'FR', 'BE'])
    })

    it('should sort alphabetically by translated name', () => {
      const countries: MuiTelInputCountry[] = ['FR', 'BE', 'CA']
      const displayNames = new Intl.DisplayNames('fr', {
        type: 'region'
      })

      expect(filterCountries(countries, displayNames, {})).toStrictEqual([
        'BE',
        'CA',
        'FR'
      ])
    })
  })
})
