import type React from 'react'
import { paperClasses } from '@mui/material/Paper'
import Popover, { type PopoverProps } from '@mui/material/Popover'
import { styled } from '@mui/material/styles'

export const PopoverStyled: React.ComponentType<PopoverProps> = styled(
  Popover,
  { name: 'MuiTelInput', slot: 'Popover' }
)({
  [`& > .${paperClasses.root}`]: {
    width: 320,
    maxHeight: 'min(400px, 100dvh - 32px)',
    overflow: 'hidden'
  }
})
