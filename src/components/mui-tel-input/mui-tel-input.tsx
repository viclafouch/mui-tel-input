'use client'

import React from 'react'
import ReactDOM from 'react-dom'
import { CountryPicker } from '@components/country-picker/country-picker'
import { ExtensionField } from '@components/extension-field/extension-field'
import { FlagButton } from '@components/flag-button/flag-button'
import { HiddenInput } from '@components/hidden-input/hidden-input'
import InputAdornment from '@mui/material/InputAdornment'
import { inputBaseClasses } from '@mui/material/InputBase'
import { useThemeProps } from '@mui/material/styles'
import { mergeSlotProps, useForkRef } from '@mui/material/utils'
import { telInputClasses } from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { copyWithoutSpaces } from '@shared/helpers/copy'
import { getValidCountry } from '@shared/helpers/country'
import { getDisplayNames } from '@shared/helpers/intl'
import { prependEndAdornment } from '@shared/helpers/slot-props'
import { joinClassNames } from '@shared/helpers/slots'
import { useInputEvents } from '@shared/hooks/use-input-events'
import { useMismatchProps } from '@shared/hooks/use-mismatch-props'
import { usePhone } from '@shared/hooks/use-phone'
import type {
  MuiTelInputOwnerState,
  MuiTelInputProps
} from '@shared/types/mui-tel-input'
import { Root } from './mui-tel-input.styled'

export const MuiTelInput = (inProps: MuiTelInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiTelInput' })
  const {
    value,
    defaultValue = '',
    name,
    onChange,
    onBlur,
    onFocus,
    onCopy,
    onDoubleClick,
    forceCallingCode = false,
    defaultCountry,
    onlyCountries,
    excludedCountries,
    continents,
    preferredCountries: _preferredCountries,
    langOfCountryName,
    disableFormatting = false,
    formatValue,
    disableDropdown = false,
    focusOnSelectCountry = false,
    disabled = false,
    disableSearch = false,
    noOptionsText: _noOptionsText,
    withExtension = false,
    classes,
    className,
    slots,
    slotProps,
    inputRef: inputRefFromProps,
    ...restTextFieldProps
  } = props
  const inputRef = React.useRef<HTMLInputElement>(null)
  const handleInputRef = useForkRef(inputRef, inputRefFromProps)
  const pickerId = React.useId()
  const [anchorEl, setAnchorEl] = React.useState<Element | null>(null)
  const displayNames = getDisplayNames(langOfCountryName)

  useMismatchProps(props)

  const phone = usePhone({
    value,
    defaultValue,
    onChange,
    inputRef,
    options: {
      defaultCountry: forceCallingCode
        ? getValidCountry(defaultCountry)
        : defaultCountry,
      onlyCountries,
      excludedCountries,
      continents,
      forceCallingCode,
      disableFormatting,
      formatValue,
      withExtension
    }
  })
  const { handleDoubleClick, handleFocus, handleBlur } = useInputEvents({
    inputRef,
    onDoubleClick,
    onFocus,
    onBlur: (event) => {
      onBlur?.(event, phone.getInfo('blur'))
    }
  })
  const ownerState: MuiTelInputOwnerState = {
    ...props,
    countryCode: phone.countryCode,
    forceCallingCode,
    disabled,
    disableDropdown,
    disableFormatting,
    disableSearch,
    focusOnSelectCountry,
    withExtension,
    isOpen: anchorEl !== null
  }
  const isValueSplit = forceCallingCode || withExtension

  const closePicker = () => {
    setAnchorEl(null)
  }

  const handleSelectCountry = (countryCode: MuiTelInputCountry) => {
    ReactDOM.flushSync(() => {
      closePicker()
      phone.selectCountry(countryCode)
    })

    if (focusOnSelectCountry) {
      inputRef.current?.focus()
    }
  }

  return (
    <>
      <Root
        autoComplete="tel"
        {...restTextFieldProps}
        type="tel"
        disabled={disabled}
        name={isValueSplit ? undefined : name}
        ownerState={ownerState}
        value={phone.displayedValue}
        inputRef={handleInputRef}
        className={joinClassNames(
          telInputClasses.root,
          classes?.root,
          className
        )}
        onChange={phone.handleInputChange}
        onDoubleClick={handleDoubleClick}
        onFocus={handleFocus}
        onBlur={handleBlur}
        slots={slots}
        slotProps={{
          ...slotProps,
          htmlInput: mergeSlotProps(slotProps?.htmlInput, {
            onCopy: (event: React.ClipboardEvent<HTMLInputElement>) => {
              onCopy?.(event)
              copyWithoutSpaces(event)
            }
          }),
          input: mergeSlotProps(
            withExtension
              ? prependEndAdornment(
                  slotProps?.input,
                  <ExtensionField
                    ownerState={ownerState}
                    value={phone.extension}
                    onChange={phone.handleExtensionChange}
                  />
                )
              : slotProps?.input,
            {
              startAdornment: (
                <InputAdornment position="start" sx={{ flexShrink: 0 }}>
                  <FlagButton
                    ownerState={ownerState}
                    displayNames={displayNames}
                    pickerId={pickerId}
                    onOpen={(button) => {
                      setAnchorEl(button.closest(`.${inputBaseClasses.root}`))
                    }}
                  />
                </InputAdornment>
              )
            }
          )
        }}
      />
      <HiddenInput
        name={isValueSplit ? name : undefined}
        value={phone.displayedValue === '' ? '' : phone.value}
        disabled={disabled}
      />
      {!disableDropdown ? (
        <CountryPicker
          id={pickerId}
          ownerState={ownerState}
          displayNames={displayNames}
          anchorEl={anchorEl}
          onClose={closePicker}
          onSelectCountry={handleSelectCountry}
        />
      ) : null}
    </>
  )
}
