import { parsePhoneNumberFromString } from 'libphonenumber-js'
import { type CountryFilters, matchIsCountryAccepted } from './country'

export function matchIsValidTel(
  text: string,
  options: CountryFilters = {}
): boolean {
  const phoneNumber = parsePhoneNumberFromString(text, { extract: false })

  return Boolean(
    phoneNumber?.country &&
    phoneNumber.isValid() &&
    matchIsCountryAccepted(phoneNumber.country, options)
  )
}
