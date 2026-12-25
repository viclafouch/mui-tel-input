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

## Next.js integration

The components carry `'use client'`: import them from a Server Component or a Client Component, with nothing to configure.

## [Documentation](https://viclafouch.github.io/mui-tel-input/)

## Migrate from v11 to v12

- MUI 9 and React 19 are required. With MUI 7 or React 18, stay on v11.
- The supported browsers are [those of MUI 9](https://mui.com/material-ui/getting-started/supported-platforms/): Chrome 117, Edge 121, Firefox 121 and Safari 17.
- The components carry `'use client'`: `transpilePackages` is no longer needed in Next.js.
- `slotProps` also takes functions, and your handlers run beside those of the component instead of replacing them.
- The theme customizes the component through `components.MuiTelInput`: `defaultProps`, `styleOverrides` and `variants`.
- The list of countries has a search field, by name, by country code or by calling code. Remove it with [`disableSearch`](https://viclafouch.github.io/mui-tel-input/docs/api-reference/#disablesearch).
- `MenuProps` becomes [`PopoverProps`](https://viclafouch.github.io/mui-tel-input/docs/api-reference/#popoverprops): the list is no longer a MUI `Menu`. The class names do not change, but the elements that carry them do: an option is a plain `li`, not a `MenuItem`. `aria-haspopup` is now `dialog`.
- `onCopy` runs before the copy, which drops the spaces of the number, instead of replacing it. Call `event.preventDefault()` in it to copy something else.
- The caret stays in place when you edit the middle of the number, and Ctrl+Z restores the previous numbers.
- A pasted international number replaces the current one. A second `+` no longer cuts the number.
- `countryCode` is always the displayed country, in `onBlur` and after a change of `defaultCountry` too.
- `preferredCountries` no longer shows a country that `onlyCountries` or `continents` refuses. An empty `onlyCountries` no longer refuses every country.
- `getNumberType` is no longer exported: `libphonenumber-js` deprecated it. Use `info.numberType`, or `parsePhoneNumber(value).getType()`.
- `MuiTelInputInfo` has a new key, `extension`, and `reason` can be `'extension'`.
- New props: [`formatValue`](https://viclafouch.github.io/mui-tel-input/docs/api-reference/#formatvalue), [`withExtension`](https://viclafouch.github.io/mui-tel-input/docs/api-reference/#withextension), [`dropdownIcon`](https://viclafouch.github.io/mui-tel-input/docs/api-reference/#dropdownicon).
- `autoComplete` defaults to `tel`.
- The published file is now `dist/index.js`. An import of `mui-tel-input` stays the same. An import of `mui-tel-input/dist/mui-tel-input.es.js` must become `mui-tel-input`.
- `package.json` has no `main` field anymore, only `exports`. A tool that does not read `exports`, such as webpack 4, no longer finds the package.
- `libphonenumber-js` is no longer copied into the published file. Your package manager installs it, and your app shares one copy of it.
- The published file is no longer minified: the bundler of your app does it.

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
