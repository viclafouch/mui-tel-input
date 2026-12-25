import React from 'react'
import InputAdornment from '@mui/material/InputAdornment'
import type { InputBaseProps } from '@mui/material/InputBase'
import { extensionFieldClass } from '@shared/constants/classes'
import { ExtensionFieldStyled } from './extension-field.styled'

type ExtensionFieldProps = InputBaseProps

export const ExtensionField = ({
  className,
  inputProps,
  ...restInputBaseProps
}: ExtensionFieldProps) => {
  return (
    <InputAdornment position="end" sx={{ flexShrink: 0 }}>
      <ExtensionFieldStyled
        placeholder="ext."
        {...restInputBaseProps}
        className={`${extensionFieldClass} ${className || ''}`}
        inputProps={{
          'aria-label': 'Extension',
          inputMode: 'numeric',
          autoComplete: 'tel-extension',
          ...inputProps
        }}
      />
    </InputAdornment>
  )
}
