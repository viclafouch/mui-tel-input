import React from 'react'
import { CountryList } from '@components/country-list/country-list'
import type { PopoverProps } from '@mui/material/Popover'
import { useTheme } from '@mui/material/styles'
import { mergeSlotProps } from '@mui/material/utils'
import { telInputClasses } from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiTelInputOwnerState } from '@shared/types/mui-tel-input'
import { PopoverStyled } from './country-picker.styled'

type CountryPickerProps = {
  id: string
  ownerState: MuiTelInputOwnerState
  displayNames: Intl.DisplayNames
  anchorEl: Element | null
  onClose: () => void
  onSelectCountry: (countryCode: MuiTelInputCountry) => void
}

export const CountryPicker = ({
  id,
  ownerState,
  displayNames,
  anchorEl,
  onClose,
  onSelectCountry
}: CountryPickerProps) => {
  const { classes, isOpen, slotProps } = ownerState
  const popoverProps: Partial<PopoverProps> | undefined = resolveSlotProps(
    slotProps?.popover,
    ownerState
  )
  const horizontal = useTheme().direction === 'rtl' ? 'right' : 'left'

  const handleClose: NonNullable<PopoverProps['onClose']> = (event, reason) => {
    popoverProps?.onClose?.(event, reason)
    onClose()
  }

  return (
    <PopoverStyled
      anchorOrigin={{ vertical: 'bottom', horizontal }}
      transformOrigin={{ vertical: 'top', horizontal }}
      {...popoverProps}
      ownerState={ownerState}
      open={isOpen}
      anchorEl={anchorEl}
      onClose={handleClose}
      keepMounted={false}
      className={joinClassNames(
        telInputClasses.popover,
        classes?.popover,
        popoverProps?.className
      )}
      slotProps={{
        ...popoverProps?.slotProps,
        paper: mergeSlotProps(popoverProps?.slotProps?.paper, {
          id,
          role: 'dialog',
          'aria-label': 'Countries'
        })
      }}
    >
      <CountryList
        ownerState={ownerState}
        displayNames={displayNames}
        onSelectCountry={onSelectCountry}
        onClose={onClose}
        onEscape={(event) => {
          handleClose(event, 'escapeKeyDown')
        }}
      />
    </PopoverStyled>
  )
}
