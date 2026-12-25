import { type CountryCode, getCountries } from 'libphonenumber-js'

export type MuiTelInputCountry = CountryCode

export const ISO_CODES: readonly MuiTelInputCountry[] = getCountries()

export const DEFAULT_ISO_CODE: MuiTelInputCountry = 'US'
