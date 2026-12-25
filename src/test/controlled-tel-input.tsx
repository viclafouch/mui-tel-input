import React from 'react'
import { MuiTelInput } from '@components/mui-tel-input/mui-tel-input'
import type { MuiTelInputProps } from '@shared/types/mui-tel-input'

type ControlledTelInputProps = MuiTelInputProps

export const ControlledTelInput = ({
  value: initialValue = '',
  onChange,
  ...restProps
}: ControlledTelInputProps) => {
  const [value, setValue] = React.useState(initialValue)

  return (
    <>
      <MuiTelInput
        label="Phone"
        {...restProps}
        value={value}
        onChange={(newValue, info) => {
          setValue(newValue)
          onChange?.(newValue, info)
        }}
      />
      <input aria-label="Outside" />
    </>
  )
}

export const UnformattedTelInput = () => {
  const [value, setValue] = React.useState('')

  return (
    <MuiTelInput
      label="Phone"
      value={value}
      onChange={(_value, info) => {
        setValue(info.numberValue ?? '')
      }}
    />
  )
}
