// oxlint-disable-next-line typescript/no-deprecated -- the public API still re-exports getNumberType
export { AsYouType, getNumberType } from 'libphonenumber-js'
export { MuiTelInput } from '@components/mui-tel-input/mui-tel-input'
export { classes, textFieldClass } from '@shared/constants/classes'
export { matchIsValidTel } from '@shared/helpers/valid-phone-number'
export type {
  MuiTelInputContinent,
  MuiTelInputCountry,
  MuiTelInputFlagElement,
  MuiTelInputInfo,
  MuiTelInputProps,
  MuiTelInputReason
} from '@shared/types/mui-tel-input'
