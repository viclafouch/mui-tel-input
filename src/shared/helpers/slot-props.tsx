import React from 'react'
import type { TextFieldProps } from '@mui/material/TextField'

type InputSlotProps = NonNullable<TextFieldProps['slotProps']>['input']

export function prependEndAdornment(
  inputSlotProps: InputSlotProps,
  adornment: React.ReactNode
): InputSlotProps {
  if (typeof inputSlotProps === 'function') {
    return (ownerState) => {
      const resolvedProps = inputSlotProps(ownerState)

      return {
        ...resolvedProps,
        endAdornment: (
          <>
            {adornment}
            {resolvedProps?.endAdornment}
          </>
        )
      }
    }
  }

  return {
    ...inputSlotProps,
    endAdornment: (
      <>
        {adornment}
        {inputSlotProps?.endAdornment}
      </>
    )
  }
}
