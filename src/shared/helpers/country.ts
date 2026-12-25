import { getCountryCallingCode } from 'libphonenumber-js'
import metadata from 'libphonenumber-js/metadata.min'
import {
  CONTINENTS,
  type MuiTelInputContinent
} from '@shared/constants/continents'
import {
  DEFAULT_ISO_CODE,
  type MuiTelInputCountry
} from '@shared/constants/countries'

export type CountryFilters = {
  onlyCountries?: readonly MuiTelInputCountry[]
  excludedCountries?: readonly MuiTelInputCountry[]
  continents?: readonly MuiTelInputContinent[]
}

export type FilterCountriesOptions = CountryFilters & {
  preferredCountries?: readonly MuiTelInputCountry[]
}

export function getCallingCodeWithPlus(isoCode: MuiTelInputCountry): string {
  return `+${getCountryCallingCode(isoCode)}`
}

export function getCountriesOfCallingCode(
  callingCode: string
): readonly MuiTelInputCountry[] {
  return metadata.country_calling_codes[callingCode] ?? []
}

export function getValidCountry(
  country?: MuiTelInputCountry
): MuiTelInputCountry {
  return country || DEFAULT_ISO_CODE
}

function matchContinentsIncludeCountry(
  continents: readonly MuiTelInputContinent[],
  isoCode: MuiTelInputCountry
): boolean {
  return continents.some((continentCode) => {
    return CONTINENTS[continentCode].includes(isoCode)
  })
}

export function matchIsCountryAccepted(
  isoCode: MuiTelInputCountry,
  { onlyCountries, excludedCountries, continents }: CountryFilters
): boolean {
  return (
    !excludedCountries?.includes(isoCode) &&
    (!onlyCountries?.length || onlyCountries.includes(isoCode)) &&
    (!continents?.length || matchContinentsIncludeCountry(continents, isoCode))
  )
}

export function matchIsCountryListed(
  isoCode: MuiTelInputCountry,
  { onlyCountries, excludedCountries, continents }: CountryFilters
): boolean {
  return matchIsCountryAccepted(
    isoCode,
    onlyCountries?.length
      ? { onlyCountries }
      : { excludedCountries, continents }
  )
}

function sortByName(
  countries: readonly MuiTelInputCountry[],
  displayNames: Intl.DisplayNames
): MuiTelInputCountry[] {
  const { compare } = new Intl.Collator(displayNames.resolvedOptions().locale)

  return countries
    .map((isoCode) => {
      return { isoCode, name: displayNames.of(isoCode) ?? isoCode }
    })
    .toSorted((countryA, countryB) => {
      return compare(countryA.name, countryB.name)
    })
    .map(({ isoCode }) => {
      return isoCode
    })
}

export function filterCountries(
  countries: readonly MuiTelInputCountry[],
  displayNames: Intl.DisplayNames,
  { preferredCountries = [], ...filters }: FilterCountriesOptions
): MuiTelInputCountry[] {
  const matchIsListed = (isoCode: MuiTelInputCountry) => {
    return matchIsCountryListed(isoCode, filters)
  }

  return [
    ...new Set([
      ...preferredCountries.filter(matchIsListed),
      ...sortByName(countries.filter(matchIsListed), displayNames)
    ])
  ]
}
