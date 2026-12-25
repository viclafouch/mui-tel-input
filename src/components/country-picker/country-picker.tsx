import React from 'react'
import {
  CountryList,
  type CountryListProps
} from '@components/country-list/country-list'
import type { PopoverProps as MuiPopoverProps } from '@mui/material/Popover'
import { useTheme } from '@mui/material/styles'
import { mergeSlotProps } from '@mui/material/utils'
import { menuClass } from '@shared/constants/classes'
import type { MuiTelInputProps } from '@shared/types/mui-tel-input'
import { PopoverStyled } from './country-picker.styled'

type CountryPickerProps = Omit<CountryListProps, 'onEscape'> &
  Pick<MuiTelInputProps, 'PopoverProps'> & {
    id: string
    anchorEl: Element | null
  }

export const CountryPicker = ({
  id,
  anchorEl,
  onClose,
  PopoverProps,
  ...countryListProps
}: CountryPickerProps) => {
  const { className, slotProps, ...restPopoverProps } = PopoverProps ?? {}

  const horizontal = useTheme().direction === 'rtl' ? 'right' : 'left'

  const handleClose: NonNullable<MuiPopoverProps['onClose']> = (
    event,
    reason
  ) => {
    restPopoverProps.onClose?.(event, reason)
    onClose()
  }

  return (
    <PopoverStyled
      anchorOrigin={{ vertical: 'bottom', horizontal }}
      transformOrigin={{ vertical: 'top', horizontal }}
      {...restPopoverProps}
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={handleClose}
      keepMounted={false}
      className={`${menuClass} ${className || ''}`}
      slotProps={{
        ...slotProps,
        paper: mergeSlotProps(slotProps?.paper, {
          id,
          role: 'dialog',
          'aria-label': 'Countries'
        })
      }}
    >
      <CountryList
        {...countryListProps}
        onClose={onClose}
        onEscape={(event) => {
          handleClose(event, 'escapeKeyDown')
        }}
      />
    </PopoverStyled>
  )
}
