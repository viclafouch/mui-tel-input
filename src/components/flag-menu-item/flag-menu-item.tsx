import React from 'react'
import { Flag } from '@components/flag/flag'
import MenuItem, { type MenuItemProps } from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import {
  callingCodeClass,
  listItemIconFlagClass,
  listItemTextCountryClass,
  menuItemClass
} from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { getCallingCodeOfCountry } from '@shared/helpers/country'
import { getDefaultImgProps } from '@shared/helpers/flag'
import type { GetFlagElement } from '@shared/types/mui-tel-input'
import { Styled } from './flag-menu-item.styled'

export type FlagMenuItemProps = MenuItemProps & {
  isoCode: MuiTelInputCountry
  onSelectCountry: (isoCode: MuiTelInputCountry) => void
  countryName: string
  getFlagElement: GetFlagElement
}

const FlagMenuItem = ({
  isoCode,
  onSelectCountry,
  countryName,
  getFlagElement,
  ...restMenuItemProps
}: FlagMenuItemProps) => {
  const handleClick = (event: React.MouseEvent<HTMLLIElement>) => {
    event.preventDefault()
    onSelectCountry(isoCode)
  }

  return (
    <MenuItem
      {...restMenuItemProps}
      onClick={handleClick}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role, jsx-a11y/role-has-required-aria-props -- the published DOM is a MUI li with the option role
      role="option"
      data-testid={`option-${isoCode}`}
      className={menuItemClass}
    >
      <Styled.ListItemIcon className={listItemIconFlagClass}>
        <Flag isoCode={isoCode}>
          {getFlagElement(isoCode, {
            countryName,
            isSelected: false,
            imgProps: getDefaultImgProps({ isoCode, countryName })
          })}
        </Flag>
      </Styled.ListItemIcon>
      <Styled.ListItemText className={listItemTextCountryClass}>
        {countryName}
      </Styled.ListItemText>
      <Typography
        variant="body2"
        color="text.secondary"
        className={callingCodeClass}
      >
        +{getCallingCodeOfCountry(isoCode)}
      </Typography>
    </MenuItem>
  )
}

export const MemoizedFlagMenuItem = React.memo(FlagMenuItem)
