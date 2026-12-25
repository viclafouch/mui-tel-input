<div align="center">
  <img src="https://viclafouch.github.io/mui-tel-input/img/logo.svg" width="80" />
</div>
<div align="center">
<h1>Material UI tel input</h1>
  <p>A phone number input designed for the React library <a href="https://mui.com/">MUI (Material UI)</a></p>
</div>
<div align="center">

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/viclafouch/mui-tel-input/blob/main/LICENSE)
![ts](https://badgen.net/badge/Built%20With/TypeScript/blue)
[![npm](https://img.shields.io/npm/v/mui-tel-input)](https://www.npmjs.com/package/mui-tel-input)

<div align="center">
  <img src="https://github.com/viclafouch/mui-tel-input/blob/main/mui-tel-input.gif" width="100%" />
</div>

</div>

## Installation

```
npm install mui-tel-input
```

The component uses [libphonenumber-js](https://www.npmjs.com/package/libphonenumber-js) for phone number parsing and formatting.

## Usage

```jsx
import React from 'react'
import { MuiTelInput } from 'mui-tel-input'

const MyComponent = () => {
  const [value, setValue] = React.useState('')

  const handleChange = (newValue) => {
    setValue(newValue)
  }

  return <MuiTelInput value={value} onChange={handleChange} />
}
```

## Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

## [Documentation](https://viclafouch.github.io/mui-tel-input/)

## Migrate from v11 to v12

### Renamed

The component now follows the conventions of MUI: see [Customization](https://viclafouch.github.io/mui-tel-input/docs/css/).

| Before | Now |
| --- | --- |
| `getFlagElement` | `slots.flag`, or `slotProps.flag` to change the image |
| `unknownFlagElement` | `slots.flag`, with a `countryCode` that is `null` |
| `FlagIconButtonProps` | `slotProps.flagButton` |
| `MenuProps` | `slotProps.popover`: the list is no longer a `Menu` |
| exports `classes`, `textFieldClass` | `telInputClasses` |
| export `getNumberType` | `info.numberType`, or `parsePhoneNumber(value).getType()` |
| type `MuiTelInputFlagElement` | `MuiTelInputFlagProps` |
| `value={undefined}` to empty the field | `value=""`: without a `value`, the component keeps its own |
| `data-testid="FR"`, `data-testid="option-FR"` | the role and the name: `getByRole('option', { name: /^France/ })` |
| `.MuiTelInput-TextField` | `.MuiTelInput-root` |
| `.MuiTelInput-IconButton` | `.MuiTelInput-flagButton` |
| `.MuiTelInput-Flag`, `.MuiTelInput-FlagImg` | `.MuiTelInput-flag`, the image itself |
| `.MuiTelInput-ListItemIcon-flag` | removed: `.MuiTelInput-option .MuiTelInput-flag` |
| `.MuiTelInput-Menu` | `.MuiTelInput-popover` |
| `.MuiTelInput-MenuItem` | `.MuiTelInput-option` |
| `.MuiTelInput-ListItemText-country` | `.MuiTelInput-optionName` |
| `.MuiTelInput-Typography-calling-code` | `.MuiTelInput-optionCallingCode` |

### Changed

- MUI 9 and React 19 are required. With MUI 7 or React 18, stay on v11.
- The button is named "Select a country, France selected", and the list is a dialog with a search field.
- New props: `formatValue`, `withExtension`, `disableSearch`, `noOptionsText`, `defaultValue`.
- Without a `value`, the component keeps its own. Start a controlled value at `''`, never at `undefined`.
- `MuiTelInputInfo` is a type, no longer an interface.
- With `forceCallingCode`, the form receives the whole number, no longer the text without its calling code.
- The code is compiled by the [React Compiler](https://react.dev/reference/react-compiler/compiling-libraries).
- The supported browsers are [those of MUI 9](https://mui.com/material-ui/getting-started/supported-platforms/): Chrome 117, Edge 121, Firefox 121 and Safari 17.
- `transpilePackages` is no longer needed in Next.js.
- The list of countries has a search field, by name, by country code or by calling code. Remove it with [`disableSearch`](https://viclafouch.github.io/mui-tel-input/docs/api-reference/#disablesearch).
- `onCopy` runs before the copy, which drops the spaces of the number, instead of replacing it. Call `event.preventDefault()` in it to copy something else.
- The caret stays in place when you edit the middle of the number, and Ctrl+Z restores the previous numbers.
- A pasted international number replaces the current one. A second `+` no longer cuts the number.
- `countryCode` is always the displayed country, in `onBlur` and after a change of `defaultCountry` too.
- `preferredCountries` no longer shows a country that `onlyCountries` or `continents` refuses. An empty `onlyCountries` no longer refuses every country.
- `MuiTelInputInfo` has a new key, `extension`, and `reason` can be `'extension'`.
- `autoComplete` defaults to `tel`.
- The published file is now `dist/index.js`. An import of `mui-tel-input` stays the same. An import of `mui-tel-input/dist/mui-tel-input.es.js` must become `mui-tel-input`.
- `package.json` has no `main` field anymore, only `exports`. A tool that does not read `exports`, such as webpack 4, no longer finds the package.
- `libphonenumber-js` is no longer copied into the published file. Your package manager installs it, and your app shares one copy of it.

## Changelog

Go to [GitHub Releases](https://github.com/viclafouch/mui-tel-input/releases)

## TypeScript

This library comes with TypeScript "typings". If you happen to find any bugs in those, create an issue.

### 🐛 Bugs

Please file an issue for bugs, missing documentation, or unexpected behavior.

### 💡 Feature Requests

Please file an issue to suggest new features. Vote on feature requests by adding
a 👍. This helps maintainers prioritize what to work on.

## LICENSE

MIT
