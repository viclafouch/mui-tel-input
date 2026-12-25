import { describe, expect, it } from 'vitest'
import { type CountryOption, searchCountries } from './search'

const COUNTRIES: CountryOption[] = [
  { isoCode: 'ZA', name: 'Afrique du Sud', callingCode: '27' },
  { isoCode: 'CI', name: 'Côte d’Ivoire', callingCode: '225' },
  { isoCode: 'US', name: 'États-Unis', callingCode: '1' },
  { isoCode: 'FR', name: 'France', callingCode: '33' },
  { isoCode: 'GP', name: 'Guadeloupe', callingCode: '590' }
]

function getIsoCodes(search: string) {
  return searchCountries(COUNTRIES, search).map(({ isoCode }) => {
    return isoCode
  })
}

describe('helpers/search', () => {
  it.each([
    { search: '', isoCodes: ['ZA', 'CI', 'US', 'FR', 'GP'] },
    { search: 'fr', isoCodes: ['FR', 'ZA'] },
    { search: 'us', isoCodes: ['US'] },
    { search: "cote d'i", isoCodes: ['CI'] },
    { search: ' ETATS', isoCodes: ['US'] },
    { search: 'sud', isoCodes: ['ZA'] },
    { search: '+33', isoCodes: ['FR'] },
    { search: '2', isoCodes: ['ZA', 'CI'] },
    { search: 'zz', isoCodes: [] }
  ])('should find $isoCodes for "$search"', ({ search, isoCodes }) => {
    expect(getIsoCodes(search)).toStrictEqual(isoCodes)
  })
})
