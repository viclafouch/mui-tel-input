import type React from 'react'
import InputBase, { type InputBaseProps } from '@mui/material/InputBase'
import { styled } from '@mui/material/styles'

type ExtensionFieldStyledProps = InputBaseProps & {
  ownerState: object
}

export const ExtensionFieldStyled: React.ComponentType<ExtensionFieldStyledProps> =
  styled(InputBase, { name: 'MuiTelInput', slot: 'extensionField' })(({
    theme
  }) => {
    return {
      width: 72,
      borderInlineStart: `1px solid ${(theme.vars ?? theme).palette.divider}`,
      paddingInlineStart: 10
    }
  })
