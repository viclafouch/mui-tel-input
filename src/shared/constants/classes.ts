import generateUtilityClasses from '@mui/material/generateUtilityClasses'

export const telInputClasses = generateUtilityClasses('MuiTelInput', [
  'root',
  'flagButton',
  'flag',
  'dropdownIcon',
  'callingCode',
  'popover',
  'searchField',
  'listbox',
  'option',
  'optionName',
  'optionCallingCode',
  'noOptions',
  'extensionField'
])

export type MuiTelInputClasses = typeof telInputClasses
