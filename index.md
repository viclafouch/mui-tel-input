> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-tel-input/llms.txt

# MUI tel input

> A phone number input designed for the React library MUI built with libphonenumber-js

This file contains all documentation content in a single document following the llmstxt.org standard.

## Getting Started

### Install

```bash
npm install mui-tel-input
```

It needs [MUI](https://mui.com/material-ui/getting-started/installation/) 9, with the styling engine that MUI installs, and React 19. It supports [the browsers of MUI](https://mui.com/material-ui/getting-started/supported-platforms/).

### Simple usage

```jsx
import React from 'react'
import { MuiTelInput } from 'mui-tel-input'

const MyComponent = () => {
  const [phone, setPhone] = React.useState('')

  const handleChange = (newPhone) => {
    setPhone(newPhone)
  }

  return (
    <MuiTelInput value={phone} onChange={handleChange} />
  )
}
```

### Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

With `defaultValue` and `name`, a component keeps its own value and sends it with its form. A Server Component can use it without any state:

```jsx
<form action={save}>
  <MuiTelInput name="phone" />
</form>
```

---

## API Reference

The props are defined within `MuiTelInputProps`.

### `value`

- Type: `string`
- Default: `undefined`: the component keeps its own value

Start a controlled value at `''`, not at `undefined`.

#### Example

```tsx
<MuiTelInput />
<MuiTelInput value="+12133734253" />
```

### `defaultValue`

- Type: `string`
- Default: `''`

The first value of a component that keeps its own value, without [`value`](#value).

```tsx
<MuiTelInput name="phone" defaultValue="+33 6" />
```

The form receives the whole number, with its calling code and its extension.

### `onChange`

- Type: `(value: string, info: MuiTelInputInfo) => void`
- Default: `undefined`

Gets called once the user updates the tel value.

The callback gives you **2 parameters**:
  1. The new tel [value](#value) stringified
  2. The details of the number, a `MuiTelInputInfo`, `null` when they are unknown

#### Example

```tsx
const handleChange = (value, info) => {
  /**
  value: "+1 213 373 4253"
  info: {
    countryCallingCode: "1",
    countryCode: "US",
    nationalNumber: "2133734253",
    numberType: "FIXED_LINE_OR_MOBILE",
    numberValue: "+12133734253",
    extension: null,
    reason: "input"
  }
  **/
}

<MuiTelInput onChange={handleChange} />
```

### `onBlur`

- Type: `(event: React.FocusEvent<HTMLInputElement>, info: MuiTelInputInfo) => void`
- Default: `undefined`

Callback fired when the input loses focus. Provides the same `info` object as `onChange`.

#### Example

```tsx
const handleBlur = (event, info) => {
  /**
  info: {
    countryCallingCode: "1",
    countryCode: "US",
    nationalNumber: "2133734253",
    numberType: "FIXED_LINE_OR_MOBILE",
    numberValue: "+12133734253",
    extension: null,
    reason: "blur"
  }
  **/
}

<MuiTelInput onBlur={handleBlur} />
```

### `defaultCountry`

- Type: `MuiTelInputCountry`
- Default: `undefined`

Sets the selected country on component mount

#### Example

```tsx
<MuiTelInput defaultCountry="DE" />
```

### `forceCallingCode`

- Type: `boolean`
- Default: `false`

Displays the calling code, such as `+33`, beside the flag, where the user cannot edit it. It needs [`defaultCountry`](#defaultcountry).

#### Example

```tsx
<MuiTelInput forceCallingCode defaultCountry="BE" />
```

### `focusOnSelectCountry`

- Type: `boolean`
- Default: `false`

Autofocus the input when the user selects a country in the list.

#### Example

```tsx
<MuiTelInput focusOnSelectCountry />
```

### `onlyCountries`

- Type: `MuiTelInputCountry[]`
- Default: `undefined`

[Country codes](https://viclafouch.github.io/mui-tel-input/docs/country-codes.md) to be included in the list of countries.

#### Example

```tsx
<MuiTelInput onlyCountries={['FR', 'BE']} />
```

### `excludedCountries`

- Type: `MuiTelInputCountry[]`
- Default: `undefined`

[Country codes](https://viclafouch.github.io/mui-tel-input/docs/country-codes.md) to be excluded of the list of countries.

#### Example

```tsx
<MuiTelInput excludedCountries={['CA', 'PT']} />
```

### `preferredCountries`

- Type: `MuiTelInputCountry[]`
- Default: `undefined`

[Country codes](https://viclafouch.github.io/mui-tel-input/docs/country-codes.md) to be highlighted to the top of the list of countries.

#### Example

```tsx
<MuiTelInput preferredCountries={['BE', 'FR']} />
```

### `continents`

- Type: `MuiTelInputContinent[]`
- Default: `undefined`

[Continent codes](https://viclafouch.github.io/mui-tel-input/docs/continent-codes.md) to include a group of countries.

#### Example

```tsx
<MuiTelInput continents={['EU', 'OC']} />
```

### `disableDropdown`

- Type: `boolean`
- Default: `false`

Removes the list of countries. The flag is an image, not a button.

#### Example

```tsx
<MuiTelInput disableDropdown />
```

### `disableFormatting`

- Type: `boolean`
- Default: `false`

Removes the spaces from the value.

#### Example

```tsx
<MuiTelInput disableFormatting />
```

### `langOfCountryName`

- Type: `string`
- Default: `en`

An `Intl` locale to translate country names (see [Intl locales](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/DisplayNames)). All countries will be translated in this language.

#### Example

```tsx
<MuiTelInput langOfCountryName="fr" />
```

### `formatValue`

- Type: `(value: string, countryCode: MuiTelInputCountry) => string`
- Default: `undefined`

Changes the format of the number. It receives the number as `libphonenumber-js` writes it, and its country. Keep the digits, their order and the calling code: change only what separates them.

It is not called when [`disableFormatting`](#disableformatting) is `true`.

#### Example

```tsx
// +1 213 373 4253 becomes +1 213-373-4253
const formatValue = (value, countryCode) => {
  return countryCode === 'US'
    ? value.replace(/(\d{3}) (\d{1,3}) ?(\d*)$/, (_, ...groups) => groups.slice(0, 3).filter(Boolean).join('-'))
    : value
}

<MuiTelInput formatValue={formatValue} />
```

### `withExtension`

- Type: `boolean`
- Default: `false`

Adds a second field for the extension of the number. The value given to [`onChange`](#onchange) becomes `+1 213 373 4253 ext. 42`, which `matchIsValidTel` accepts, and `info.extension` holds `42`.

Store the whole value, not `info.numberValue`, which has no extension. The [`value`](#value) prop accepts the usual forms: `ext. 42`, `extension 42`, `x42`, `#42` and `;ext=42`.

#### Example

```tsx
<MuiTelInput withExtension defaultCountry="US" />
```

### `disableSearch`

- Type: `boolean`
- Default: `false`

Hides the search field of the list of countries. The arrow keys move in the list.

#### Example

```tsx
<MuiTelInput disableSearch onlyCountries={['FR', 'BE']} />
```

### `noOptionsText`

- Type: `React.ReactNode`
- Default: `'No country found'`

What to display when no country matches the search.

#### Example

```tsx
<MuiTelInput noOptionsText="Aucun pays trouvé" />
```

### `slots`, `slotProps`, `classes`

See [Customization](https://viclafouch.github.io/mui-tel-input/docs/css.md).

---

## Continent codes

Below the list of continents code available. These codes can be used for the [`continents`](https://viclafouch.github.io/mui-tel-input/docs/api-reference.md#continents) property of **MuiTelInput**.

| Code            | Continent
| --------------- | -------------------------------
| AF              | Africa
| AS              | Asia
| EU              | Europe
| NA              | North America
| OC              | Oceania
| SA              | South America

---

## Country codes

A "country code" is a [two-letter ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) (like `US`).

The component knows the countries of [libphonenumber-js](https://www.npmjs.com/package/libphonenumber-js), those that have phone numbers of their own. `AC` (Ascension Island), `TA` (Tristan da Cunha) and `XK` (Kosovo) are among them.

These codes can be used for the [`onlyCountries`](https://viclafouch.github.io/mui-tel-input/docs/api-reference.md#onlycountries), [`excludedCountries`](https://viclafouch.github.io/mui-tel-input/docs/api-reference.md#excludedcountries) and [`preferredCountries`](https://viclafouch.github.io/mui-tel-input/docs/api-reference.md#preferredcountries) properties of **MuiTelInput**.

---

## Customization

`MuiTelInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

### Slots

| Slot | Element | `slotProps` | `slots` | Class | Theme |
| --- | --- | --- | --- | --- | --- |
| `root` | The root element, a [TextField](https://mui.com/material-ui/api/text-field/) | | | `.MuiTelInput-root` | yes |
| `flagButton` | The [IconButton](https://mui.com/material-ui/api/icon-button/) that opens the list | yes |  | `.MuiTelInput-flagButton` | yes |
| `flag` | The image of each flag | yes | yes | `.MuiTelInput-flag` |  |
| `dropdownIcon` | An icon beside the flag, none by default. It turns when the list is open |  | yes | `.MuiTelInput-dropdownIcon` |  |
| `callingCode` | The calling code beside the flag, with `forceCallingCode` |  |  | `.MuiTelInput-callingCode` | yes |
| `popover` | The [Popover](https://mui.com/material-ui/api/popover/) of the list | yes |  | `.MuiTelInput-popover` | yes |
| `searchField` | The search field, an [InputBase](https://mui.com/material-ui/api/input-base/) | yes |  | `.MuiTelInput-searchField` |  |
| `listbox` | The list of countries | yes |  | `.MuiTelInput-listbox` |  |
| `option` | A country of the list |  |  | `.MuiTelInput-option` |  |
| `optionName` | Its name |  |  | `.MuiTelInput-optionName` |  |
| `optionCallingCode` | Its calling code |  |  | `.MuiTelInput-optionCallingCode` |  |
| `noOptions` | The text displayed when no country matches |  |  | `.MuiTelInput-noOptions` |  |
| `extensionField` | The field of the extension, an [InputBase](https://mui.com/material-ui/api/input-base/) | yes |  | `.MuiTelInput-extensionField` | yes |

The slots of the [TextField](https://mui.com/material-ui/api/text-field/#slots) itself work too: `input`, `htmlInput`, `inputLabel` and `formHelperText`.

### `slotProps`

The props of a slot, as an object or as a function. The function receives the `ownerState`: the props of the component and its state. Here, it also holds the displayed `countryCode` and `isOpen`. `flag` receives its own `countryCode`, `countryName` and `isSelected`.

```jsx
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'

<MuiTelInput
  slots={{ dropdownIcon: ArrowDropDownIcon }}
  slotProps={{
    flagButton: { 'aria-label': 'Choisir un pays' },
    searchField: { placeholder: 'Rechercher un pays' },
    extensionField: { placeholder: 'poste', 'aria-label': 'Poste' },
    listbox: { 'aria-label': 'Pays' },
    popover: { slotProps: { paper: { 'aria-label': 'Pays' } } }
  }}
/>
```

### `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`, except for an icon, which receives the props of an [SvgIcon](https://mui.com/material-ui/api/svg-icon/).

#### Flags

The flags come from https://flagcdn.com. To take the images of another service, change their address. `countryCode` is `null` when the country is unknown:

```jsx
<MuiTelInput
  slotProps={{
    flag: ({ countryCode }) =>
      countryCode ? { src: `/flags/${countryCode}.svg` } : { src: '/flags/unknown.svg' }
  }}
/>
```

To draw them with your own components, with no request, replace the slot:

```tsx
import {
  MuiTelInput,
  type MuiTelInputCountry,
  type MuiTelInputFlagProps
} from 'mui-tel-input'
import FlagBE from './flags/be'
import FlagFR from './flags/fr'

const FLAGS: Partial<Record<MuiTelInputCountry, React.ElementType>> = { BE: FlagBE, FR: FlagFR }

const Flag = ({ countryCode }: MuiTelInputFlagProps) => {
  const Component = countryCode ? FLAGS[countryCode] : null

  return Component ? <Component aria-hidden width={26} /> : null
}

<MuiTelInput onlyCountries={['BE', 'FR']} slots={{ flag: Flag }} />
```

### Classes

Target a class name, or take it from the exported `telInputClasses`:

```jsx
import { styled } from '@mui/material/styles'
import { MuiTelInput, telInputClasses } from 'mui-tel-input'

const StyledMuiTelInput = styled(MuiTelInput)({
  [`& .${telInputClasses.flagButton}`]: {
    opacity: 0.8
  }
})
```

To add your own classes to the slots, with Tailwind CSS for example, use the `classes` prop:

```jsx
<MuiTelInput classes={{ root: 'my-root', flagButton: 'my-class' }} />
```

### Theme

The theme customizes every `MuiTelInput` of your app, as it does [any MUI component](https://mui.com/material-ui/customization/theme-components/).

```jsx
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  components: {
    MuiTelInput: {
      defaultProps: { defaultCountry: 'FR', preferredCountries: ['FR', 'BE'] },
      styleOverrides: {
        root: {
          maxWidth: 400,
          variants: [{ props: { forceCallingCode: true }, style: { minWidth: 300 } }]
        },
        popover: { marginBlockStart: 8 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, Theme } from '@mui/material/styles'
import type { MuiTelInputProps } from 'mui-tel-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiTelInput: 'root' | 'flagButton' | 'callingCode' | 'popover' | 'extensionField'
  }

  interface ComponentsPropsList {
    MuiTelInput: Partial<MuiTelInputProps>
  }

  interface Components {
    MuiTelInput?: {
      defaultProps?: ComponentsPropsList['MuiTelInput']
      styleOverrides?: ComponentsOverrides<Omit<Theme, 'components'>>['MuiTelInput']
    }
  }
}
```

---

## TextField inheritance

`MuiTelInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](https://viclafouch.github.io/mui-tel-input/docs/css.md#slotprops).

#### Example

```jsx
<MuiTelInput size="small" variant="outlined" disabled />
```

`onCopy` runs before the copy, which drops the spaces of the number. Call `event.preventDefault()` in it to copy something else.

---

## Phone validation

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

---

## Playground

Need to play around with **MuiTelInput** in a live environment before deciding if it's the right fit? No problem.

[![Open in CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/mui-tel-input-p7b2jz?fontsize=14&hidenavigation=1&theme=dark)

---

## React Hook Form

`MuiTelInput` in a form of [React Hook Form](https://react-hook-form.com/):

```tsx
import React from "react";
import Button from "@mui/material/Button";
import { MuiTelInput, matchIsValidTel } from "mui-tel-input";
import { Controller, useForm } from "react-hook-form";

const App = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      tel: ""
    }
  });

  const onSubmit = (data) => {
    alert(JSON.stringify(data));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="tel"
        control={control}
        rules={{ validate: (value) => matchIsValidTel(value, { onlyCountries: ['FR'] }) }}
        render={({ field: { ref: fieldRef, value, ...fieldProps }, fieldState }) => (
          <MuiTelInput
            {...fieldProps}
            value={value ?? ''}
            inputRef={fieldRef}
            onlyCountries={["FR"]}
            helperText={fieldState.invalid ? "Tel is invalid" : ""}
            error={fieldState.invalid}
          />
        )}
      />
     <div>
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Submit
        </Button>
      </div>
    </form>
  )
}
```

[![Edit on CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/react-hook-form-with-mui-tel-input-o530m7?fontsize=14&hidenavigation=1&theme=dark)

---

## TypeScript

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
