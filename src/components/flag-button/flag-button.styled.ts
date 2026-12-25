import type React from 'react'
import IconButton, { type IconButtonProps } from '@mui/material/IconButton'
import { styled } from '@mui/material/styles'
import Typography, { type TypographyProps } from '@mui/material/Typography'

type WithOwnerState<Props> = Props & {
  ownerState: object
}

export const FlagIconButton: React.ComponentType<
  WithOwnerState<IconButtonProps>
> = styled(IconButton, { name: 'MuiTelInput', slot: 'flagButton' })({
  minWidth: 42,
  minHeight: 42,

  '&[role="presentation"]': {
    pointerEvents: 'none'
  }
})

export const DropdownIcon: React.ComponentType<React.ComponentProps<'span'>> =
  styled('span')(({ theme }) => {
    return {
      display: 'flex',
      transition: theme.transitions.create('rotate', {
        duration: theme.transitions.duration.shortest
      }),

      '[aria-expanded="true"] > &': {
        rotate: '180deg'
      },

      '@media (prefers-reduced-motion: reduce)': {
        transition: 'none'
      }
    }
  })

export const CallingCode: React.ComponentType<WithOwnerState<TypographyProps>> =
  styled(Typography, { name: 'MuiTelInput', slot: 'callingCode' })(({
    theme
  }) => {
    return {
      borderInlineEnd: `1px solid ${(theme.vars ?? theme).palette.divider}`,
      paddingInlineEnd: 10,
      cursor: 'default',
      pointerEvents: 'none'
    }
  })
