> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-tel-input/llms.txt

# TypeScript

> Use MuiTelInput with its types, in a complete example.

The package ships its types. The props are defined within the `MuiTelInputProps` type.

```tsx
import React from 'react'
import {
  MuiTelInput,
  type MuiTelInputProps,
  type MuiTelInputCountry,
  type MuiTelInputInfo,
  type MuiTelInputContinent,
  type MuiTelInputReason
} from 'mui-tel-input'

const MyComponent = () => {
  const [value, setValue] = React.useState<string>('')

  const handleChange = (newValue: string, info: MuiTelInputInfo) => {
    setValue(newValue)
  }

  const continents: MuiTelInputContinent[] = ['EU']
  const excludedCountries: MuiTelInputCountry[] = ['FR']

  return (
    <MuiTelInput
      value={value}
      onChange={handleChange}
      continents={continents}
      excludedCountries={excludedCountries}
    />
  )
}
```
