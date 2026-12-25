> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-tel-input/llms.txt

# Phone validation

> Validate a phone number with matchIsValidTel, in the browser or on the server.

`matchIsValidTel` says whether a phone number is valid. Its options, all optional, also refuse some countries.

```jsx
import React from 'react'
import { MuiTelInput, matchIsValidTel } from 'mui-tel-input'

const MyComponent = () => {
  const [value, setValue] = React.useState('+33123456789')

  const isValid = matchIsValidTel(value, {
    onlyCountries: ['FR', 'BE'],
    excludedCountries: [],
    continents: ['EU']
  })

  return (
    <MuiTelInput
      value={value}
      onChange={(newValue) => setValue(newValue)}
      error={!isValid}
    />
  )
}
```

`matchIsValidTel` has no React in it: you can also call it on your server.

The package also exports [`AsYouType`](https://gitlab.com/catamphetamine/libphonenumber-js#as-you-type-formatter), the formatter of libphonenumber-js.
