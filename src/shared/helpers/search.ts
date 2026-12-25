import { getCountryCallingCode } from 'libphonenumber-js'
import { ISO_CODES, type MuiTelInputCountry } from '@shared/constants/countries'
import { filterCountries, type FilterCountriesOptions } from './country'

export type CountryOption = {
  isoCode: MuiTelInputCountry
  name: string
  callingCode: string
}

function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replaceAll(/\p{Diacritic}/gu, '')
    .replaceAll('’', "'")
    .toLowerCase()
    .trim()
}

function getRank(
  { isoCode, name, callingCode }: CountryOption,
  query: string
): number {
  const normalizedName = normalizeText(name)
  const matchersByRank = [
    isoCode.toLowerCase() === query,
    normalizedName.startsWith(query),
    callingCode.startsWith(query) || `+${callingCode}`.startsWith(query),
    normalizedName.includes(` ${query}`),
    normalizedName.includes(query)
  ]

  return matchersByRank.indexOf(true)
}

export function searchCountries(
  options: readonly CountryOption[],
  search: string
): CountryOption[] {
  const query = normalizeText(search)

  if (query === '') {
    return [...options]
  }

  return options
    .map((option) => {
      return { option, rank: getRank(option, query) }
    })
    .filter(({ rank }) => {
      return rank !== -1
    })
    .toSorted((resultA, resultB) => {
      return resultA.rank - resultB.rank
    })
    .map(({ option }) => {
      return option
    })
}

export function getCountryOptions(
  displayNames: Intl.DisplayNames,
  options: FilterCountriesOptions
): CountryOption[] {
  return filterCountries(ISO_CODES, displayNames, options).map((isoCode) => {
    return {
      isoCode,
      name: displayNames.of(isoCode) ?? isoCode,
      callingCode: getCountryCallingCode(isoCode)
    }
  })
}
