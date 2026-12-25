import type { PhoneNumberType } from 'libphonenumber-js'
import type { IconButtonProps } from '@mui/material/IconButton'
import type { InputBaseProps } from '@mui/material/InputBase'
import type { PopoverProps as MuiPopoverProps } from '@mui/material/Popover'
import type { TextFieldProps } from '@mui/material/TextField'
import type { MuiTelInputContinent } from '@shared/constants/continents'
import type { MuiTelInputCountry } from '@shared/constants/countries'

type BaseTextFieldProps = Omit<
  TextFieldProps,
  | 'onBlur'
  | 'onChange'
  | 'select'
  | 'type'
  | 'multiline'
  | 'defaultValue'
  | 'inputProps'
  | 'InputProps'
>

export type { MuiTelInputContinent, MuiTelInputCountry }

export type MuiTelInputReason = 'country' | 'input' | 'extension' | 'blur'

export type MuiTelInputFlagElement = React.ReactNode

export type GetFlagElement = (
  isoCode: MuiTelInputCountry,
  {
    countryName,
    isSelected,
    imgProps
  }: {
    countryName: string
    isSelected: boolean
    imgProps: React.ComponentPropsWithRef<'img'>
  }
) => MuiTelInputFlagElement

// oxlint-disable-next-line typescript/consistent-type-definitions -- a consumer extends this interface through declaration merging
export interface MuiTelInputInfo {
  countryCode: MuiTelInputCountry | null
  countryCallingCode: string | null
  nationalNumber: string | null
  numberType: PhoneNumberType | null
  numberValue: string | null
  extension: string | null
  reason: MuiTelInputReason
}

type PopoverProps = Partial<
  Omit<MuiPopoverProps, 'anchorEl' | 'open' | 'children' | 'keepMounted'>
>

type SearchFieldProps = Omit<InputBaseProps, 'value' | 'defaultValue'>

type ExtensionFieldProps = Omit<
  InputBaseProps,
  'value' | 'defaultValue' | 'onChange'
>

type ForceCallingCodeWithDefaultCountry =
  | {
      forceCallingCode: true
      defaultCountry: MuiTelInputCountry
    }
  | {
      forceCallingCode?: false | undefined
      defaultCountry?: MuiTelInputCountry
    }

export type MuiTelInputProps = BaseTextFieldProps &
  ForceCallingCodeWithDefaultCountry & {
    excludedCountries?: MuiTelInputCountry[]
    onlyCountries?: MuiTelInputCountry[]
    preferredCountries?: MuiTelInputCountry[]
    focusOnSelectCountry?: boolean
    disableDropdown?: boolean
    langOfCountryName?: string
    disableFormatting?: boolean
    continents?: MuiTelInputContinent[]
    onChange?: (value: string, info: MuiTelInputInfo) => void
    onBlur?: (
      event: React.FocusEvent<HTMLInputElement>,
      info: MuiTelInputInfo
    ) => void
    value?: string | undefined
    formatValue?: (value: string, isoCode: MuiTelInputCountry) => string
    PopoverProps?: PopoverProps
    disableSearch?: boolean
    SearchFieldProps?: SearchFieldProps
    noOptionsText?: React.ReactNode
    dropdownIcon?: React.ReactNode
    withExtension?: boolean
    ExtensionFieldProps?: ExtensionFieldProps
    getFlagElement?: GetFlagElement
    unknownFlagElement?: MuiTelInputFlagElement
    FlagIconButtonProps?: Partial<IconButtonProps>
  }
