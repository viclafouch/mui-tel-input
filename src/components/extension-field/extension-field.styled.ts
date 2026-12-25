import type React from 'react'
import InputBase, { type InputBaseProps } from '@mui/material/InputBase'
import { styled } from '@mui/material/styles'

export const ExtensionFieldStyled: React.ComponentType<InputBaseProps> = styled(
  InputBase,
  { name: 'MuiTelInput', slot: 'ExtensionField' }
)(({ theme }) => {
  return {
    width: 72,
    borderInlineStart: `1px solid ${(theme.vars ?? theme).palette.divider}`,
    paddingInlineStart: 10
  }
})
