import React from 'react'

type HiddenInputProps = {
  name: string | undefined
  value: string
  disabled: boolean
}

export const HiddenInput = ({ name, value, disabled }: HiddenInputProps) => {
  return name ? (
    <input type="hidden" name={name} value={value} disabled={disabled} />
  ) : null
}
