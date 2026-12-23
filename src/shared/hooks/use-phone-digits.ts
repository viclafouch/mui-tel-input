import React from 'react'
import { AsYouType } from 'libphonenumber-js'
import type { MuiTelInputContinent } from '@shared/constants/continents'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { matchIsArray } from '@shared/helpers/array'
import {
  getCallingCodeOfCountry,
  matchContinentsIncludeCountry,
  matchIsSharedCallingCode
} from '@shared/helpers/country'
import { removeOccurrence } from '@shared/helpers/string'
import type {
  MuiTelInputInfo,
  MuiTelInputReason
} from '@shared/types/mui-tel-input'

type UsePhoneDigitsParams = {
  value: string
  forceCallingCode: boolean
  disableFormatting: boolean
  onChange?: (value: string, info: MuiTelInputInfo) => void
  defaultCountry?: MuiTelInputCountry
  excludedCountries?: MuiTelInputCountry[]
  onlyCountries?: MuiTelInputCountry[]
  continents?: MuiTelInputContinent[]
}

type State = {
  inputValue: string
  isoCode: MuiTelInputCountry | null
}

type GetInitialStateParams = {
  initialValue: string
  forceCallingCode: boolean
  disableFormatting: boolean
  defaultCountry?: MuiTelInputCountry
}

export function getInitialState({
  defaultCountry,
  initialValue,
  disableFormatting,
  forceCallingCode
}: GetInitialStateParams): State {
  const fallbackValue = defaultCountry
    ? `+${getCallingCodeOfCountry(defaultCountry)}`
    : ''

  const asYouType = new AsYouType(defaultCountry)
  let inputValue = asYouType.input(initialValue)

  if (forceCallingCode && inputValue === '+' && defaultCountry) {
    inputValue = `+${getCallingCodeOfCountry(defaultCountry)}`
  }

  const phoneNumberValue = asYouType.getNumberValue()

  if (disableFormatting && phoneNumberValue) {
    inputValue = phoneNumberValue
  }

  return {
    inputValue: inputValue || fallbackValue,
    isoCode: asYouType.getCountry() || defaultCountry || null
  }
}

type Filters = {
  excludedCountries?: MuiTelInputCountry[]
  onlyCountries?: MuiTelInputCountry[]
  continents?: MuiTelInputContinent[]
}

function matchIsIsoCodeAccepted(
  isoCode: MuiTelInputCountry,
  { excludedCountries, onlyCountries, continents }: Filters
): boolean {
  if (
    matchIsArray(excludedCountries, true) &&
    excludedCountries.includes(isoCode)
  ) {
    return false
  }

  if (matchIsArray(onlyCountries) && !onlyCountries.includes(isoCode)) {
    return false
  }

  if (
    matchIsArray(continents) &&
    !matchContinentsIncludeCountry(continents, isoCode)
  ) {
    return false
  }

  return true
}

type GetInputInfoParams = {
  asYouType: AsYouType
  reason: MuiTelInputReason
  countryOverride?: MuiTelInputCountry | null
}

function getInputInfo({
  asYouType,
  reason,
  countryOverride
}: GetInputInfoParams): MuiTelInputInfo {
  return {
    countryCallingCode: asYouType.getCallingCode() || null,
    countryCode:
      countryOverride !== undefined
        ? countryOverride
        : asYouType.getCountry() || null,
    nationalNumber: asYouType.getNationalNumber(),
    numberType: asYouType.getNumber()?.getType() ?? null,
    numberValue: asYouType.getNumberValue() || null,
    reason
  }
}

function makeSureStartWithPlusOrEmpty(inputValue: string): string {
  return inputValue.startsWith('+') || inputValue === ''
    ? inputValue
    : `+${inputValue}`
}

function makeSureStartWithPlusIsoCode(
  inputValue: string,
  country: MuiTelInputCountry | null
): string {
  if (inputValue.startsWith('+') || inputValue === '') {
    return inputValue
  }

  return country ? `+${getCallingCodeOfCountry(country)}${inputValue}` : '+'
}

export function usePhoneDigits({
  value,
  onChange,
  defaultCountry,
  onlyCountries,
  excludedCountries,
  continents,
  disableFormatting,
  forceCallingCode
}: UsePhoneDigitsParams) {
  const previousCountryRef = React.useRef<MuiTelInputCountry | null>(
    defaultCountry || null
  )
  const asYouTypeRef = React.useRef<AsYouType>(new AsYouType(defaultCountry))
  const [previousDefaultCountry, setPreviousDefaultCountry] = React.useState<
    MuiTelInputCountry | undefined
  >(defaultCountry)
  const [state, setState] = React.useState<State>(() => {
    return getInitialState({
      initialValue: value,
      defaultCountry,
      disableFormatting,
      forceCallingCode
    })
  })

  const [previousValue, setPreviousValue] = React.useState(value)

  const buildInputInfo = (
    reason: MuiTelInputReason,
    countryOverride?: MuiTelInputCountry | null
  ): MuiTelInputInfo => {
    return getInputInfo({
      asYouType: asYouTypeRef.current,
      reason,
      countryOverride
    })
  }

  const matchIsIsoCodeValid = (isoCode: MuiTelInputCountry | null) => {
    return (
      isoCode &&
      matchIsIsoCodeAccepted(isoCode, {
        onlyCountries,
        excludedCountries,
        continents
      })
    )
  }

  const typeNewValue = (inputValue: string): string => {
    asYouTypeRef.current.reset()

    return asYouTypeRef.current.input(inputValue)
  }

  const getCountryAfterInput = (
    typedCountry: MuiTelInputCountry | undefined
  ): MuiTelInputCountry | null => {
    const previousCountry = previousCountryRef.current

    if (!typedCountry) {
      return forceCallingCode ? state.isoCode : previousCountry
    }

    return previousCountry &&
      matchIsSharedCallingCode(typedCountry, previousCountry)
      ? previousCountry
      : typedCountry
  }

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const inputValue = forceCallingCode
      ? makeSureStartWithPlusIsoCode(event.target.value, state.isoCode)
      : makeSureStartWithPlusOrEmpty(event.target.value)

    const formattedValue = typeNewValue(inputValue)
    const country = getCountryAfterInput(asYouTypeRef.current.getCountry())
    const numberValue = asYouTypeRef.current.getNumberValue() || ''

    previousCountryRef.current = country

    const phoneInfo = buildInputInfo('input', country)

    if (numberValue && (!country || !matchIsIsoCodeValid(country))) {
      onChange?.(numberValue, {
        ...phoneInfo,
        countryCode: null,
        countryCallingCode: null,
        nationalNumber: null
      })
      setPreviousValue(numberValue)
      setState({
        isoCode: null,
        inputValue: numberValue
      })
    } else {
      const valueToSet = disableFormatting ? numberValue : formattedValue
      onChange?.(valueToSet, phoneInfo)
      setPreviousValue(valueToSet)
      setState({
        isoCode: country,
        inputValue: valueToSet
      })
    }
  }

  React.useEffect(() => {
    if (value !== previousValue) {
      // oxlint-disable-next-line react/set-state-in-effect -- the controlled value prop resets the typed state
      setPreviousValue(value)
      const newState = getInitialState({
        initialValue: value,
        defaultCountry,
        forceCallingCode,
        disableFormatting
      })

      const resolvedIsoCode =
        previousCountryRef.current &&
        newState.isoCode &&
        matchIsSharedCallingCode(newState.isoCode, previousCountryRef.current)
          ? previousCountryRef.current
          : newState.isoCode

      previousCountryRef.current = resolvedIsoCode
      setState({ ...newState, isoCode: resolvedIsoCode })
    }
  }, [
    value,
    previousValue,
    defaultCountry,
    forceCallingCode,
    disableFormatting
  ])

  React.useEffect(() => {
    if (defaultCountry !== previousDefaultCountry) {
      // oxlint-disable-next-line react/set-state-in-effect -- the state follows the defaultCountry change that onChange announces below
      setPreviousDefaultCountry(defaultCountry)
      asYouTypeRef.current = new AsYouType(defaultCountry)
      const { inputValue, isoCode } = getInitialState({
        initialValue: '',
        defaultCountry,
        forceCallingCode,
        disableFormatting
      })
      setPreviousValue(inputValue)
      asYouTypeRef.current.input(inputValue)
      previousCountryRef.current = asYouTypeRef.current.getCountry() || null
      // oxlint-disable-next-line react-doctor/no-pass-data-to-parent -- the public API calls onChange when defaultCountry changes
      onChange?.(
        inputValue,
        getInputInfo({ asYouType: asYouTypeRef.current, reason: 'country' })
      )
      setState({
        inputValue,
        isoCode
      })
    }
  }, [
    defaultCountry,
    previousDefaultCountry,
    onChange,
    forceCallingCode,
    disableFormatting
  ])

  const onCountryChange = (selectedCountry: MuiTelInputCountry): void => {
    if (selectedCountry === state.isoCode) {
      return
    }

    const callingCode = getCallingCodeOfCountry(selectedCountry)
    const { inputValue, isoCode } = state
    let inputValueWithoutCallingCode = inputValue

    if (isoCode) {
      const callingCodeOfPreviousCountry = getCallingCodeOfCountry(isoCode)
      const callingCodeWithPlus = `+${callingCodeOfPreviousCountry}`
      inputValueWithoutCallingCode = inputValue.startsWith(callingCodeWithPlus)
        ? removeOccurrence(inputValue, callingCodeWithPlus)
        : ''
    }

    let newValue = `+${callingCode}${inputValueWithoutCallingCode}`

    if (!disableFormatting) {
      newValue = typeNewValue(newValue)
    }

    onChange?.(newValue, {
      ...buildInputInfo('country'),
      countryCode: selectedCountry
    })
    previousCountryRef.current = selectedCountry
    setPreviousValue(newValue)
    setState({
      isoCode: selectedCountry,
      inputValue: newValue
    })
  }

  return {
    inputValue: state.inputValue,
    isoCode: state.isoCode,
    onInputChange,
    onCountryChange,
    buildInputInfo
  }
}
