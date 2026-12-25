import React from 'react'
import { action } from 'storybook/actions'
import { styled } from '@mui/material/styles'
import { createSvgIcon } from '@mui/material/SvgIcon'
import preview from '@storybook-config/preview'
import { MuiTelInput, type MuiTelInputProps, telInputClasses } from './index'

const meta = preview.meta({
  title: 'MuiTelInput',
  component: MuiTelInput
})

const ArrowDropDownIcon = createSvgIcon(<path d="m7 10 5 5 5-5z" />, 'Arrow')

type ControlledTelInputProps = MuiTelInputProps

const ControlledTelInput = (props: ControlledTelInputProps) => {
  const [value, setValue] = React.useState('')

  return (
    <MuiTelInput
      label="Phone"
      {...props}
      value={value}
      onChange={(newValue, info) => {
        action('onChange')(newValue, info)
        setValue(newValue)
      }}
    />
  )
}

const GrayscaleTelInput = styled(ControlledTelInput)({
  [`& .${telInputClasses.flag}`]: {
    filter: 'grayscale(100%)'
  }
})

export const Primary = meta.story({
  render: () => {
    return <ControlledTelInput defaultCountry="FR" />
  }
})

export const ForceCallingCode = meta.story({
  render: () => {
    return (
      <ControlledTelInput
        forceCallingCode
        defaultCountry="FR"
        preferredCountries={['FR', 'BE']}
        focusOnSelectCountry
        slots={{ dropdownIcon: ArrowDropDownIcon }}
      />
    )
  }
})

export const Extension = meta.story({
  render: () => {
    return <ControlledTelInput withExtension defaultCountry="US" />
  }
})

export const CustomizationByClassName = meta.story({
  render: () => {
    return <GrayscaleTelInput defaultCountry="FR" />
  }
})
