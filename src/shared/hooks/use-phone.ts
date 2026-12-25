import React from 'react'
import { useControlled } from '@mui/material/utils'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { CARET_AT_END, getCaret } from '@shared/helpers/caret'
import { getCallingCodeWithPlus } from '@shared/helpers/country'
import {
  createHistory,
  type History,
  pushEntry,
  redo,
  replacePresent,
  undo
} from '@shared/helpers/history'
import {
  getInfoOfState,
  getStateOfCountry,
  getStateOfTypedText,
  getStateOfValue,
  getValueOfState,
  matchIsSameState,
  type PhoneOptions,
  type PhoneState
} from '@shared/helpers/phone'
import {
  cleanTypedText,
  matchIsInsertedAtOnce
} from '@shared/helpers/typed-text'
import type {
  MuiTelInputProps,
  MuiTelInputReason
} from '@shared/types/mui-tel-input'
import { useCaret } from './use-caret'
import { useFormReset } from './use-form-reset'
import { useHistoryEvents } from './use-history-events'

type UsePhoneParams = {
  value: string | undefined
  defaultValue: string
  onChange: MuiTelInputProps['onChange']
  inputRef: React.RefObject<HTMLInputElement | null>
  options: PhoneOptions
}

export function usePhone({
  value: valueFromProps,
  defaultValue,
  onChange,
  inputRef,
  options
}: UsePhoneParams) {
  const { defaultCountry, forceCallingCode } = options
  const [value, setValue] = useControlled({
    controlled: valueFromProps,
    default: defaultValue,
    name: 'MuiTelInput',
    state: 'value'
  })
  const [history, setHistory] = React.useState(() => {
    return createHistory(getStateOfValue(value, null, options))
  })
  const [previousValue, setPreviousValue] = React.useState(value)
  const previousDefaultCountryRef = React.useRef(defaultCountry)
  const state = history.present

  if (value !== previousValue) {
    setPreviousValue(value)
    setHistory((currentHistory) => {
      const { present } = currentHistory
      const newState = getStateOfValue(value, present, options)

      return matchIsSameState(newState, present)
        ? currentHistory
        : createHistory(newState)
    })
  }

  const updateHistory = (
    newHistory: History<PhoneState>,
    reason: MuiTelInputReason
  ) => {
    const newValue = getValueOfState(newHistory.present)
    setPreviousValue(newValue)
    setValue(newValue)
    setHistory(newHistory)
    onChange?.(newValue, getInfoOfState(newHistory.present, reason))
  }

  React.useEffect(() => {
    if (defaultCountry !== previousDefaultCountryRef.current) {
      previousDefaultCountryRef.current = defaultCountry
      updateHistory(
        createHistory(getStateOfValue('', null, options)),
        'country'
      )
    }
  })

  useFormReset(inputRef, () => {
    if (valueFromProps === undefined) {
      setPreviousValue(defaultValue)
      setValue(defaultValue)
      setHistory(createHistory(getStateOfValue(defaultValue, null, options)))
    }
  })

  const requestCaret = useCaret(inputRef)

  useHistoryEvents({
    inputRef,
    onAction: (action) => {
      const newHistory = action === 'undo' ? undo(history) : redo(history)

      if (newHistory !== history) {
        updateHistory(
          replacePresent(newHistory, {
            ...newHistory.present,
            extension: state.extension
          }),
          'input'
        )
      }
    }
  })

  const displayedValue =
    forceCallingCode && state.isoCode
      ? state.inputValue
          .replace(getCallingCodeWithPlus(state.isoCode), '')
          .trimStart()
      : state.inputValue

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value: text, selectionEnd } = event.target
    const { nativeEvent } = event
    const { inputType, data } =
      nativeEvent instanceof InputEvent
        ? nativeEvent
        : { inputType: '', data: null }
    const position = selectionEnd ?? text.length
    const { cleanText, isReplaced } = cleanTypedText({
      text,
      caret: position,
      isInsertedAtOnce: matchIsInsertedAtOnce({ inputType, data }),
      previousText: displayedValue
    })
    requestCaret(
      isReplaced ? CARET_AT_END : getCaret({ text, position, inputType })
    )
    updateHistory(
      pushEntry(history, getStateOfTypedText(cleanText, state, options)),
      'input'
    )
  }

  const handleExtensionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    updateHistory(
      replacePresent(history, {
        ...state,
        extension: event.target.value.replaceAll(/\D/gu, '')
      }),
      'extension'
    )
  }

  const selectCountry = (isoCode: MuiTelInputCountry) => {
    if (isoCode !== state.isoCode) {
      updateHistory(
        pushEntry(history, getStateOfCountry(isoCode, state, options)),
        'country'
      )
    } else if (state.isCountryGuessed) {
      setHistory(replacePresent(history, { ...state, isCountryGuessed: false }))
    }
  }

  return {
    value: getValueOfState(state),
    displayedValue,
    countryCode: state.isoCode,
    extension: state.extension,
    getInfo: (reason: MuiTelInputReason) => {
      return getInfoOfState(state, reason)
    },
    selectCountry,
    handleInputChange,
    handleExtensionChange
  }
}
