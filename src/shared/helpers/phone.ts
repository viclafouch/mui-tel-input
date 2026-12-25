import { AsYouType } from 'libphonenumber-js'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import type {
  MuiTelInputInfo,
  MuiTelInputProps,
  MuiTelInputReason
} from '@shared/types/mui-tel-input'
import {
  type CountryFilters,
  getCallingCodeWithPlus,
  getCountriesOfCallingCode,
  matchIsCountryListed
} from './country'

const EXTENSION_REGEX = /\s*(?:;ext=|e?xt(?:ension)?\.?|x|#)\s*(\d*)\s*$/iu

export type PhoneState = {
  inputValue: string
  isoCode: MuiTelInputCountry | null
  isCountryGuessed: boolean
  extension: string
}

type CountryState = Pick<PhoneState, 'isoCode' | 'isCountryGuessed'>

export type PhoneOptions = CountryFilters &
  Pick<MuiTelInputProps, 'defaultCountry' | 'formatValue' | 'withExtension'> & {
    forceCallingCode: boolean
    disableFormatting: boolean
  }

function parsePhone(text: string, defaultCountry?: MuiTelInputCountry) {
  const asYouType = new AsYouType(defaultCountry)
  const formattedValue = asYouType.input(text)

  return {
    asYouType,
    formattedValue,
    numberValue: asYouType.getNumberValue() ?? ''
  }
}

function splitExtension(value: string) {
  const [suffix, extension = ''] = EXTENSION_REGEX.exec(value) ?? ['']

  return { number: value.slice(0, value.length - suffix.length), extension }
}

function guessCountry(
  callingCode: string,
  likelyCountries: readonly (MuiTelInputCountry | null | undefined)[],
  options: PhoneOptions
): MuiTelInputCountry | null {
  const countries = getCountriesOfCallingCode(callingCode)
  const [mainCountry = null] = countries
  const guess = [...likelyCountries, ...countries].find((isoCode) => {
    return (
      isoCode &&
      countries.includes(isoCode) &&
      matchIsCountryListed(isoCode, options)
    )
  })

  return guess ?? mainCountry
}

function resolveCountry(
  asYouType: AsYouType,
  previousState: CountryState | null,
  options: PhoneOptions
): CountryState | null {
  const callingCode = asYouType.getCallingCode()
  const typedCountry = asYouType.getCountry()
  const previousCountry = previousState?.isoCode

  if (!callingCode || getCountriesOfCallingCode(callingCode).length === 0) {
    return null
  }

  if (
    previousState &&
    previousCountry &&
    !previousState.isCountryGuessed &&
    getCountriesOfCallingCode(callingCode).includes(previousCountry)
  ) {
    return { isoCode: previousCountry, isCountryGuessed: false }
  }

  if (typedCountry) {
    return { isoCode: typedCountry, isCountryGuessed: false }
  }

  const guess = guessCountry(
    callingCode,
    [previousCountry, options.defaultCountry],
    options
  )

  return { isoCode: guess, isCountryGuessed: guess !== options.defaultCountry }
}

function getCountryWithoutCallingCode(
  asYouType: AsYouType,
  previousState: CountryState | null,
  { defaultCountry }: PhoneOptions
): CountryState {
  const country = asYouType.getCountry() ?? defaultCountry ?? null
  const isPreviousCountryKept =
    country &&
    previousState?.isoCode &&
    getCallingCodeWithPlus(country) ===
      getCallingCodeWithPlus(previousState.isoCode)

  return isPreviousCountryKept
    ? previousState
    : { isoCode: country, isCountryGuessed: false }
}

function formatPhone(
  { formattedValue, numberValue }: ReturnType<typeof parsePhone>,
  isoCode: MuiTelInputCountry | null,
  { disableFormatting, formatValue }: PhoneOptions
): string {
  if (disableFormatting) {
    return numberValue
  }

  return formatValue && isoCode
    ? formatValue(formattedValue, isoCode)
    : formattedValue
}

export function getStateOfValue(
  value: string,
  previousState: CountryState | null,
  options: PhoneOptions
): PhoneState {
  const { defaultCountry, forceCallingCode, withExtension } = options
  const { number, extension } = withExtension
    ? splitExtension(value)
    : { number: value, extension: '' }
  const phone = parsePhone(number, defaultCountry)
  const { isoCode, isCountryGuessed } =
    resolveCountry(phone.asYouType, previousState, options) ??
    getCountryWithoutCallingCode(phone.asYouType, previousState, options)
  const inputValue =
    forceCallingCode && phone.formattedValue === '+'
      ? ''
      : formatPhone(phone, isoCode, options) || phone.formattedValue

  return {
    inputValue:
      inputValue ||
      (defaultCountry ? getCallingCodeWithPlus(defaultCountry) : ''),
    isoCode,
    isCountryGuessed,
    extension
  }
}

function toInternational(
  text: string,
  { isoCode }: PhoneState,
  forceCallingCode: boolean
): string {
  if (text === '' || text.startsWith('+')) {
    return text
  }

  if (!forceCallingCode) {
    return `+${text}`
  }

  return isoCode ? `${getCallingCodeWithPlus(isoCode)}${text}` : '+'
}

export function getStateOfTypedText(
  typedText: string,
  previousState: PhoneState,
  options: PhoneOptions
): PhoneState {
  const { number, extension } = options.withExtension
    ? splitExtension(typedText)
    : { number: typedText, extension: '' }
  const phone = parsePhone(
    toInternational(number, previousState, options.forceCallingCode)
  )
  const { isoCode, isCountryGuessed } =
    resolveCountry(phone.asYouType, previousState, options) ?? previousState
  const isRefused =
    phone.numberValue !== '' &&
    (!isoCode || !matchIsCountryListed(isoCode, options))

  return {
    extension: extension || previousState.extension,
    isoCode: isRefused ? null : isoCode,
    isCountryGuessed,
    inputValue: isRefused
      ? phone.numberValue
      : formatPhone(phone, isoCode, options)
  }
}

export function getStateOfCountry(
  isoCode: MuiTelInputCountry,
  previousState: PhoneState,
  options: PhoneOptions
): PhoneState {
  const previousCallingCode = previousState.isoCode
    ? getCallingCodeWithPlus(previousState.isoCode)
    : null
  const nationalValue =
    previousCallingCode &&
    previousState.inputValue.startsWith(previousCallingCode)
      ? previousState.inputValue.slice(previousCallingCode.length)
      : ''
  const phone = parsePhone(`${getCallingCodeWithPlus(isoCode)}${nationalValue}`)

  return {
    ...previousState,
    isoCode,
    isCountryGuessed: false,
    inputValue: formatPhone(phone, isoCode, options)
  }
}

export function getValueOfState({ inputValue, extension }: PhoneState): string {
  return extension && inputValue
    ? `${inputValue} ext. ${extension}`
    : inputValue
}

export function getInfoOfState(
  { inputValue, isoCode, extension }: PhoneState,
  reason: MuiTelInputReason
): MuiTelInputInfo {
  const { asYouType, numberValue } = parsePhone(
    inputValue,
    isoCode ?? undefined
  )
  const isRefused = numberValue !== '' && !isoCode

  return {
    countryCallingCode: isRefused ? null : asYouType.getCallingCode() || null,
    countryCode: isoCode,
    nationalNumber: isRefused ? null : asYouType.getNationalNumber(),
    numberType: asYouType.getNumber()?.getType() ?? null,
    numberValue: numberValue || null,
    extension: extension || null,
    reason
  }
}

export function matchIsSameState(
  stateA: PhoneState,
  stateB: PhoneState
): boolean {
  return (
    stateA.inputValue === stateB.inputValue &&
    stateA.isoCode === stateB.isoCode &&
    stateA.isCountryGuessed === stateB.isCountryGuessed &&
    stateA.extension === stateB.extension
  )
}
