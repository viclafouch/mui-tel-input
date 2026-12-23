import React from 'react'
import ReactDOM from 'react-dom'
import { FlagButton } from '@components/flag-button/flag-button'
import { FlagsMenu } from '@components/flags-menu/flags-menu'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import { textFieldClass } from '@shared/constants/classes'
import {
  getCallingCodeOfCountry,
  getValidCountry
} from '@shared/helpers/country'
import {
  defaultUnknownFlagElement,
  getDefaultFlagElement
} from '@shared/helpers/flag'
import { refToRefs } from '@shared/helpers/ref'
import { removeOccurrence } from '@shared/helpers/string'
import { useAnchor } from '@shared/hooks/use-anchor'
import { useInputEvents } from '@shared/hooks/use-input-events'
import { useMismatchProps } from '@shared/hooks/use-mismatch-props'
import { usePhoneDigits } from '@shared/hooks/use-phone-digits'
import type {
  MuiTelInputCountry,
  MuiTelInputProps
} from '@shared/types/mui-tel-input'

export const MuiTelInput = (props: MuiTelInputProps) => {
  const {
    forceCallingCode = false,
    onlyCountries,
    excludedCountries,
    defaultCountry,
    onDoubleClick,
    onFocus,
    onCopy,
    onBlur,
    value = '',
    ref: propRef,
    slotProps,
    inputRef: inputRefFromProps,
    disabled,
    onChange,
    disableDropdown,
    disableFormatting = false,
    focusOnSelectCountry,
    langOfCountryName,
    continents,
    preferredCountries,
    MenuProps,
    className,
    getFlagElement = getDefaultFlagElement,
    unknownFlagElement = defaultUnknownFlagElement,
    FlagIconButtonProps,
    ...restTextFieldProps
  } = props
  const validDefaultCountry = forceCallingCode
    ? getValidCountry(defaultCountry)
    : defaultCountry

  useMismatchProps(props)

  const {
    onInputChange,
    onCountryChange,
    isoCode,
    inputValue,
    buildInputInfo
  } = usePhoneDigits({
    forceCallingCode,
    defaultCountry: validDefaultCountry,
    value: value ?? '',
    onChange,
    excludedCountries,
    onlyCountries,
    disableFormatting,
    continents
  })

  const { openMenu, anchorEl, anchorRef, closeMenu } = useAnchor({
    disabled,
    disableDropdown
  })

  const { inputRef, handleDoubleClick, handleCopy, handleFocus } =
    useInputEvents({
      onDoubleClick,
      onCopy,
      onFocus
    })

  const handleChangeCountry = (newCountry: MuiTelInputCountry) => {
    ReactDOM.flushSync(() => {
      closeMenu()
      onCountryChange(newCountry)
    })

    if (focusOnSelectCountry && inputRef.current) {
      inputRef.current.focus()
    }
  }

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    onBlur?.(event, buildInputInfo('blur'))
  }

  const isoCodeWithPlus = isoCode ? `+${getCallingCodeOfCountry(isoCode)}` : ''
  const validInputValue = forceCallingCode
    ? removeOccurrence(inputValue, isoCodeWithPlus).trimStart()
    : inputValue

  return (
    <>
      <TextField
        type="tel"
        disabled={disabled}
        value={validInputValue}
        ref={refToRefs([propRef])}
        onDoubleClick={handleDoubleClick}
        // oxlint-disable-next-line react/refs -- refToRefs returns a callback ref and reads no ref during render
        inputRef={refToRefs([inputRef, inputRefFromProps])}
        className={`${textFieldClass} ${className || ''}`}
        onChange={onInputChange}
        onBlur={handleBlur}
        onFocus={handleFocus}
        slotProps={{
          htmlInput: {
            onCopy: handleCopy,
            // oxlint-disable-next-line typescript/no-misused-spread -- MUI types a slot prop as an object or a function, and only the object form is supported
            ...slotProps?.htmlInput
          },
          input: {
            startAdornment: (
              <InputAdornment position="start" sx={{ flexShrink: 0 }}>
                <FlagButton
                  isFlagsMenuOpened={Boolean(anchorEl)}
                  isoCode={isoCode}
                  forceCallingCode={forceCallingCode}
                  onClick={openMenu}
                  disabled={disabled}
                  getFlagElement={getFlagElement}
                  unknownFlagElement={unknownFlagElement}
                  disableDropdown={Boolean(disableDropdown)}
                  {...FlagIconButtonProps}
                />
              </InputAdornment>
            ),
            ref: anchorRef,
            // oxlint-disable-next-line typescript/no-misused-spread -- MUI types a slot prop as an object or a function, and only the object form is supported
            ...slotProps?.input
          }
        }}
        {...restTextFieldProps}
      />
      {!disableDropdown ? (
        <FlagsMenu
          onlyCountries={onlyCountries}
          excludedCountries={excludedCountries}
          continents={continents}
          anchorEl={anchorEl}
          isoCode={isoCode}
          preferredCountries={preferredCountries}
          onClose={closeMenu}
          langOfCountryName={langOfCountryName}
          onSelectCountry={handleChangeCountry}
          getFlagElement={getFlagElement}
          {...MenuProps}
        />
      ) : null}
    </>
  )
}
