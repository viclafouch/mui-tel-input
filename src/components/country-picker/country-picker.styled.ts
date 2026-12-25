import type React from 'react'
import { paperClasses } from '@mui/material/Paper'
import Popover, { type PopoverProps } from '@mui/material/Popover'
import { styled } from '@mui/material/styles'

type PopoverStyledProps = PopoverProps & {
  ownerState: object
}

export const PopoverStyled: React.ComponentType<PopoverStyledProps> = styled(
  Popover,
  { name: 'MuiTelInput', slot: 'popover' }
)({
  [`& > .${paperClasses.root}`]: {
    width: 320,
    maxHeight: 'min(400px, 100dvh - 32px)',
    overflow: 'hidden'
  }
})
