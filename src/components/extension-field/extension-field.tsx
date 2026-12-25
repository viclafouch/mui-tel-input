import React from 'react'
import InputAdornment from '@mui/material/InputAdornment'
import { telInputClasses } from '@shared/constants/classes'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiTelInputOwnerState } from '@shared/types/mui-tel-input'
import { ExtensionFieldStyled } from './extension-field.styled'

type ExtensionFieldProps = {
  ownerState: MuiTelInputOwnerState
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export const ExtensionField = ({
  ownerState,
  value,
  onChange
}: ExtensionFieldProps) => {
  const { classes, disabled, slotProps } = ownerState
  const {
    'aria-label': ariaLabel = 'Extension',
    inputProps,
    ...restFieldProps
  } = resolveSlotProps(slotProps?.extensionField, ownerState) ?? {}

  return (
    <InputAdornment position="end" sx={{ flexShrink: 0 }}>
      <ExtensionFieldStyled
        placeholder="ext."
        {...restFieldProps}
        ownerState={ownerState}
        disabled={disabled || restFieldProps.disabled}
        className={joinClassNames(
          telInputClasses.extensionField,
          classes?.extensionField,
          restFieldProps.className
        )}
        value={value}
        onChange={onChange}
        inputProps={{
          'aria-label': ariaLabel,
          inputMode: 'numeric',
          autoComplete: 'tel-extension',
          ...inputProps
        }}
      />
    </InputAdornment>
  )
}
