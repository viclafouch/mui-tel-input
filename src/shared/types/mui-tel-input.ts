import type React from 'react'
import type { PhoneNumberType } from 'libphonenumber-js'
import type { IconButtonProps } from '@mui/material/IconButton'
import type { InputBaseProps } from '@mui/material/InputBase'
import type { PopoverProps } from '@mui/material/Popover'
import type { SvgIconProps } from '@mui/material/SvgIcon'
import type { TextFieldProps } from '@mui/material/TextField'
import type { MuiTelInputClasses } from '@shared/constants/classes'
import type { MuiTelInputContinent } from '@shared/constants/continents'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import type { SlotPropsOf } from '@shared/helpers/slots'

export type { MuiTelInputContinent, MuiTelInputCountry }

type BaseTextFieldProps = Omit<
  TextFieldProps,
  | 'classes'
  | 'defaultValue'
  | 'inputProps'
  | 'InputProps'
  | 'multiline'
  | 'onBlur'
  | 'onChange'
  | 'select'
  | 'slotProps'
  | 'slots'
  | 'type'
  | 'value'
>

export type MuiTelInputReason = 'country' | 'input' | 'extension' | 'blur'

export type MuiTelInputInfo = {
  countryCode: MuiTelInputCountry | null
  countryCallingCode: string | null
  nationalNumber: string | null
  numberType: PhoneNumberType | null
  numberValue: string | null
  extension: string | null
  reason: MuiTelInputReason
}

type FlagState = {
  countryCode: MuiTelInputCountry | null
  countryName: string
  isSelected: boolean
}

export type MuiTelInputFlagProps = React.ComponentProps<'img'> &
  FlagState & {
    ownerState: MuiTelInputFlagOwnerState
  }

type ForceCallingCodeProps =
  | { forceCallingCode: true; defaultCountry: MuiTelInputCountry }
  | { forceCallingCode?: false; defaultCountry?: MuiTelInputCountry }

export type MuiTelInputProps = BaseTextFieldProps &
  ForceCallingCodeProps & {
    value?: string
    defaultValue?: string
    onlyCountries?: MuiTelInputCountry[]
    excludedCountries?: MuiTelInputCountry[]
    preferredCountries?: MuiTelInputCountry[]
    continents?: MuiTelInputContinent[]
    langOfCountryName?: string
    focusOnSelectCountry?: boolean
    disableDropdown?: boolean
    disableSearch?: boolean
    disableFormatting?: boolean
    formatValue?: (value: string, countryCode: MuiTelInputCountry) => string
    withExtension?: boolean
    noOptionsText?: React.ReactNode
    classes?: Partial<MuiTelInputClasses>
    onChange?: (value: string, info: MuiTelInputInfo) => void
    onBlur?: (
      event: React.FocusEvent<HTMLInputElement>,
      info: MuiTelInputInfo
    ) => void
    slots?: TextFieldProps['slots'] & {
      flag?: React.JSXElementConstructor<MuiTelInputFlagProps>
      dropdownIcon?: React.ElementType<SvgIconProps>
    }
    slotProps?: TextFieldProps['slotProps'] & {
      flag?: SlotPropsOf<React.ComponentProps<'img'>, MuiTelInputFlagOwnerState>
      flagButton?: SlotPropsOf<IconButtonProps, MuiTelInputOwnerState>
      popover?: SlotPropsOf<
        Partial<
          Omit<PopoverProps, 'anchorEl' | 'children' | 'keepMounted' | 'open'>
        >,
        MuiTelInputOwnerState
      >
      searchField?: SlotPropsOf<
        Omit<InputBaseProps, 'defaultValue' | 'value'>,
        MuiTelInputOwnerState
      >
      listbox?: SlotPropsOf<
        React.ComponentPropsWithoutRef<'ul'>,
        MuiTelInputOwnerState
      >
      extensionField?: SlotPropsOf<
        Omit<InputBaseProps, 'defaultValue' | 'onChange' | 'value'>,
        MuiTelInputOwnerState
      >
    }
  }

export type MuiTelInputOwnerState = Omit<
  MuiTelInputProps,
  'forceCallingCode'
> & {
  countryCode: MuiTelInputCountry | null
  forceCallingCode: boolean
  disabled: boolean
  disableDropdown: boolean
  disableFormatting: boolean
  disableSearch: boolean
  focusOnSelectCountry: boolean
  withExtension: boolean
  isOpen: boolean
}

export type MuiTelInputFlagOwnerState = MuiTelInputOwnerState & FlagState
