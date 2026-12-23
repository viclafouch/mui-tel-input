import React from 'react'
import { action } from 'storybook/actions'
import { Box, styled } from '@mui/material'
import { ISO_CODES } from '@shared/constants/countries'
import type { Meta, StoryFn } from '@storybook/react-vite'
import { classes, MuiTelInput, type MuiTelInputProps } from './index'

const meta = {
  title: 'MuiTelInput',
  component: MuiTelInput,
  argTypes: {
    defaultCountry: {
      options: ISO_CODES,
      control: { type: 'select' }
    },
    langOfCountryName: {
      options: ISO_CODES,
      control: { type: 'select' }
    },
    disableDropdown: {
      options: [true, false],
      control: { type: 'boolean' }
    },
    disableFormatting: {
      options: [true, false],
      control: { type: 'boolean' }
    },
    focusOnSelectCountry: {
      options: [true, false],
      control: { type: 'boolean' }
    },
    excludedCountries: {
      options: ISO_CODES,
      control: { type: 'object' }
    },
    onlyCountries: {
      options: ISO_CODES,
      control: { type: 'object' }
    },
    preferredCountries: {
      options: ISO_CODES,
      control: { type: 'object' }
    }
  }
} satisfies Meta<typeof MuiTelInput>

export default meta

const getFlagImage: NonNullable<MuiTelInputProps['getFlagElement']> = (
  isoCode,
  { imgProps }
) => {
  // oxlint-disable-next-line jsx-a11y/alt-text -- the alt comes from imgProps
  return <img {...imgProps} />
}

export const Primary: StoryFn<typeof MuiTelInput> = ({ value, ...rest }) => {
  const [state, setState] = React.useState<string | undefined>()

  const handleChange = (
    ...argsChange: Parameters<NonNullable<MuiTelInputProps['onChange']>>
  ) => {
    action('onChange')(argsChange)
    setState(argsChange[0])
  }

  return (
    <MuiTelInput
      {...rest}
      value={state}
      getFlagElement={getFlagImage}
      forceCallingCode
      focusOnSelectCountry
      FlagIconButtonProps={{ 'aria-label': 'Select country' }}
      defaultCountry="FR"
      preferredCountries={['FR']}
      onChange={handleChange}
    />
  )
}

const WithStyledFlag = styled(MuiTelInput)`
  .${classes.flagImg} {
    filter: grayscale(100%);
    width: 20px;
  }
`

export const CustomizationByClassNameConstant: StoryFn<typeof MuiTelInput> = ({
  value,
  ...rest
}) => {
  const [state, setState] = React.useState<string | undefined>()

  const handleChange = (
    ...argsChange: Parameters<NonNullable<MuiTelInputProps['onChange']>>
  ) => {
    action('onChange')(argsChange)
    setState(argsChange[0])
  }

  return (
    <Box>
      <pre>
        <code>{`const WithStyledFlag = styled(MuiTelInput)
  .\${classes.flagImg} {
    filter: grayscale(100%);
    width: 20px;
  }
`}</code>
      </pre>
      <WithStyledFlag
        {...rest}
        value={state}
        getFlagElement={getFlagImage}
        forceCallingCode
        defaultCountry="FR"
        preferredCountries={['FR']}
        onChange={handleChange}
      />
    </Box>
  )
}
