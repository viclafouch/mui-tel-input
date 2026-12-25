import React from 'react'
import { Flag } from '@components/flag/flag'
import type { IconButtonProps } from '@mui/material/IconButton'
import {
  dropdownIconClass,
  flagButtonClass,
  flagContainerClass
} from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { getCallingCodeWithPlus } from '@shared/helpers/country'
import type { GetFlagElement } from '@shared/types/mui-tel-input'
import { CallingCode, DropdownIcon, FlagIconButton } from './flag-button.styled'

type FlagButtonProps = IconButtonProps & {
  isoCode: MuiTelInputCountry | null
  displayNames: Intl.DisplayNames
  forceCallingCode: boolean
  isPickerOpen: boolean
  pickerId: string
  disableDropdown: boolean
  dropdownIcon: React.ReactNode
  getFlagElement: GetFlagElement
  unknownFlagElement: React.ReactNode
}

export const FlagButton = ({
  isoCode,
  displayNames,
  forceCallingCode,
  isPickerOpen,
  pickerId,
  disableDropdown,
  dropdownIcon,
  getFlagElement,
  unknownFlagElement,
  className,
  ...restIconButtonProps
}: FlagButtonProps) => {
  const countryName = isoCode ? (displayNames.of(isoCode) ?? isoCode) : ''
  const flagElement = isoCode ? (
    <Flag
      isoCode={isoCode}
      countryName={countryName}
      isSelected
      getFlagElement={getFlagElement}
    />
  ) : (
    <span className={flagContainerClass}>{unknownFlagElement}</span>
  )

  return (
    <>
      {disableDropdown ? (
        <FlagIconButton
          tabIndex={-1}
          className={`${flagButtonClass} ${className || ''}`}
          role="presentation"
          disableRipple
          sx={{ pointerEvents: 'none' }}
          component="span"
        >
          {flagElement}
        </FlagIconButton>
      ) : (
        <FlagIconButton
          aria-label={
            countryName ? `${countryName}, Open flags menu` : 'Open flags menu'
          }
          aria-haspopup="dialog"
          aria-controls={isPickerOpen ? pickerId : undefined}
          aria-expanded={isPickerOpen}
          {...restIconButtonProps}
          className={`${flagButtonClass} ${className || ''}`}
        >
          {flagElement}
          {dropdownIcon ? (
            <DropdownIcon className={dropdownIconClass}>
              {dropdownIcon}
            </DropdownIcon>
          ) : null}
        </FlagIconButton>
      )}
      {forceCallingCode && isoCode ? (
        <CallingCode>{getCallingCodeWithPlus(isoCode)}</CallingCode>
      ) : null}
    </>
  )
}
