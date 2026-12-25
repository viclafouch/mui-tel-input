'use client'

import React from 'react'
import ReactDOM from 'react-dom'
import { CountryPicker } from '@components/country-picker/country-picker'
import { ExtensionField } from '@components/extension-field/extension-field'
import { FlagButton } from '@components/flag-button/flag-button'
import InputAdornment from '@mui/material/InputAdornment'
import { inputBaseClasses } from '@mui/material/InputBase'
import { useThemeProps } from '@mui/material/styles'
import { mergeSlotProps, useForkRef } from '@mui/material/utils'
import { textFieldClass } from '@shared/constants/classes'
import { copyWithoutSpaces } from '@shared/helpers/copy'
import { getValidCountry } from '@shared/helpers/country'
import {
  defaultUnknownFlagElement,
  getDefaultFlagElement
} from '@shared/helpers/flag'
import { getDisplayNames } from '@shared/helpers/intl'
import { prependEndAdornment } from '@shared/helpers/slot-props'
import { useInputEvents } from '@shared/hooks/use-input-events'
import { useMismatchProps } from '@shared/hooks/use-mismatch-props'
import { usePhone } from '@shared/hooks/use-phone'
import type {
  MuiTelInputCountry,
  MuiTelInputProps
} from '@shared/types/mui-tel-input'
import { Root } from './mui-tel-input.styled'

export const MuiTelInput = (inProps: MuiTelInputProps) => {
  const props = useThemeProps({ props: inProps, name: 'MuiTelInput' })
  const {
    value,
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
    preferredCountries,
    langOfCountryName,
    disableFormatting = false,
    formatValue,
    disableDropdown = false,
    focusOnSelectCountry = false,
    disableSearch,
    SearchFieldProps,
    noOptionsText,
    dropdownIcon,
    getFlagElement = getDefaultFlagElement,
    unknownFlagElement = defaultUnknownFlagElement,
    FlagIconButtonProps,
    PopoverProps,
    withExtension = false,
    ExtensionFieldProps,
    disabled,
    className,
    slotProps,
    inputRef: inputRefFromProps,
    ...restTextFieldProps
  } = props
  const inputRef = React.useRef<HTMLInputElement>(null)
  const handleInputRef = useForkRef(inputRef, inputRefFromProps)
  const pickerId = React.useId()
  const [anchorEl, setAnchorEl] = React.useState<Element | null>(null)
  const displayNames = React.useMemo(() => {
    return getDisplayNames(langOfCountryName)
  }, [langOfCountryName])

  useMismatchProps(props)

  const phone = usePhone({
    value: value ?? '',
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

  const closePicker = () => {
    setAnchorEl(null)
  }

  const handleSelectCountry = (isoCode: MuiTelInputCountry) => {
    ReactDOM.flushSync(() => {
      closePicker()
      phone.selectCountry(isoCode)
    })

    if (focusOnSelectCountry) {
      inputRef.current?.focus()
    }
  }

  const inputSlotProps = withExtension
    ? prependEndAdornment(
        slotProps?.input,
        <ExtensionField
          disabled={disabled}
          {...ExtensionFieldProps}
          value={phone.extension}
          onChange={phone.handleExtensionChange}
        />
      )
    : slotProps?.input

  return (
    <>
      <Root
        type="tel"
        autoComplete="tel"
        {...restTextFieldProps}
        ownerState={props}
        disabled={disabled}
        value={phone.displayedValue}
        inputRef={handleInputRef}
        className={`${textFieldClass} ${className || ''}`}
        onChange={phone.handleInputChange}
        onDoubleClick={handleDoubleClick}
        onFocus={handleFocus}
        onBlur={handleBlur}
        slotProps={{
          ...slotProps,
          htmlInput: mergeSlotProps(slotProps?.htmlInput, {
            onCopy: (event: React.ClipboardEvent<HTMLInputElement>) => {
              onCopy?.(event)
              copyWithoutSpaces(event)
            }
          }),
          input: mergeSlotProps(inputSlotProps, {
            startAdornment: (
              <InputAdornment position="start" sx={{ flexShrink: 0 }}>
                <FlagButton
                  disabled={disabled}
                  {...FlagIconButtonProps}
                  isoCode={phone.isoCode}
                  displayNames={displayNames}
                  forceCallingCode={forceCallingCode}
                  isPickerOpen={Boolean(anchorEl)}
                  pickerId={pickerId}
                  disableDropdown={disableDropdown}
                  dropdownIcon={dropdownIcon}
                  getFlagElement={getFlagElement}
                  unknownFlagElement={unknownFlagElement}
                  onClick={(event) => {
                    FlagIconButtonProps?.onClick?.(event)
                    setAnchorEl(
                      event.currentTarget.closest(`.${inputBaseClasses.root}`)
                    )
                  }}
                />
              </InputAdornment>
            )
          })
        }}
      />
      {!disableDropdown ? (
        <CountryPicker
          id={pickerId}
          anchorEl={anchorEl}
          onClose={closePicker}
          PopoverProps={PopoverProps}
          isoCode={phone.isoCode}
          displayNames={displayNames}
          onSelectCountry={handleSelectCountry}
          getFlagElement={getFlagElement}
          onlyCountries={onlyCountries}
          excludedCountries={excludedCountries}
          continents={continents}
          preferredCountries={preferredCountries}
          disableSearch={disableSearch}
          SearchFieldProps={SearchFieldProps}
          noOptionsText={noOptionsText}
        />
      ) : null}
    </>
  )
}
