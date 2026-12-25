import type React from 'react'
import { styled } from '@mui/material/styles'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

type RootProps = TextFieldProps & {
  ownerState: object
}

export const Root: React.ComponentType<RootProps> = styled(TextField, {
  name: 'MuiTelInput',
  slot: 'root'
})({})
