export const textFieldClass = 'MuiTelInput-TextField'
export const flagContainerClass = 'MuiTelInput-Flag'
export const flagImgClass = 'MuiTelInput-FlagImg'
export const flagButtonClass = 'MuiTelInput-IconButton'
export const menuClass = 'MuiTelInput-Menu'
export const menuItemClass = 'MuiTelInput-MenuItem'
export const listItemIconFlagClass = 'MuiTelInput-ListItemIcon-flag'
export const listItemTextCountryClass = 'MuiTelInput-ListItemText-country'
export const callingCodeClass = 'MuiTelInput-Typography-calling-code'

export const classes = {
  textField: textFieldClass,
  flagContainer: flagContainerClass,
  flagImg: flagImgClass,
  flagButton: flagButtonClass,
  menu: menuClass,
  menuItem: menuItemClass,
  listItemIconFlag: listItemIconFlagClass,
  listItemTextCountry: listItemTextCountryClass,
  callingCode: callingCodeClass
} as const satisfies Record<string, string>
