import type React from 'react'
import { styled } from '@mui/material/styles'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

type RootProps = TextFieldProps & {
  ownerState: object
}

const STYLING_PROPS: PropertyKey[] = ['as', 'ownerState', 'sx', 'theme']

export const Root: React.ComponentType<RootProps> = styled(TextField, {
  name: 'MuiTelInput',
  slot: 'Root',
  shouldForwardProp: (prop) => {
    return !STYLING_PROPS.includes(prop)
  }
})({})
