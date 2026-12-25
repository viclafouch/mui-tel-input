---
sidebar_position: 3
---

# API Reference

This article discusses the API and props of **MuiTelInput**. Props are defined within `MuiTelInputProps`.

## `value`

- Type: `string` | `undefined`
- Default: `''`

### Example

```tsx
<MuiTelInput />
<MuiTelInput value="+12133734253" />
```

## `defaultValue`

- Type: `string`
- Default: `''`

The first value of a component that keeps its own value, without [`value`](#value).

```tsx
<MuiTelInput name="phone" defaultValue={'+33 6'} />
```

The form receives the whole number, with its calling code and its extension.

## `onChange`

- Type: `(value: string, info: MuiTelInputInfo) => void`
- Default: `undefined`

Gets called once the user updates the tel value.

The callback gives you **2 parameters**:
  1. The new tel [value](#value) stringified
  2. An object of different useful informations about the tel (`country`, `extension`, etc..)

### Example

```tsx
const handleChange = (value, info) => {
  /**
  value: "+33123456789"
  info: {
    countryCallingCode: "33",
    countryCode: "FR",
    nationalNumber: "123456789",
    numberType: "FIXED_LINE_OR_MOBILE",
    numberValue: "+33123456789",
    extension: null,
    reason: "input"
  }
  **/
}

<MuiTelInput onChange={handleChange} />
```

## `onBlur`

- Type: `(event: React.FocusEvent<HTMLInputElement>, info: MuiTelInputInfo) => void`
- Default: `undefined`

Callback fired when the input loses focus. Provides the same `info` object as `onChange`.

### Example

```tsx
const handleBlur = (event, info) => {
  /**
  info: {
    countryCallingCode: "33",
    countryCode: "FR",
    nationalNumber: "123456789",
    numberType: "FIXED_LINE_OR_MOBILE",
    numberValue: "+33123456789",
    extension: null,
    reason: "blur"
  }
  **/
}

<MuiTelInput onBlur={handleBlur} />
```

## `defaultCountry`

- Type: `string`
- Default: `undefined`

Sets the selected country on component mount

### Example

```tsx
<MuiTelInput defaultCountry="DE" />
```

## `forceCallingCode`

- Type: `boolean`
- Default: `false`

Displays the calling code (e.g: +33) as read-only next to the flag and with a divider instead of as part of the input field. Needs `defaultCountry` prop to be defined or will default to `US`.

### Example

```tsx
<MuiTelInput forceCallingCode defaultCountry="BE" />
```

## `focusOnSelectCountry`

- Type: `boolean`
- Default: `false`

Autofocus the input when the user selects a country in the list.

### Example

```tsx
<MuiTelInput focusOnSelectCountry />
```

## `onlyCountries`

- Type: `MuiTelInputCountry[]`
- Default: `undefined`

[Country codes](/docs/country-codes) to be included in the list of countries.

### Example

```tsx
<MuiTelInput onlyCountries={['FR', 'BE']} />
```

## `excludedCountries`

- Type: `MuiTelInputCountry[]`
- Default: `undefined`

[Country codes](/docs/country-codes) to be excluded of the list of countries.

### Example

```tsx
<MuiTelInput excludedCountries={['CA', 'PT']} />
```

## `preferredCountries`

- Type: `MuiTelInputCountry[]`
- Default: `undefined`

[Country codes](/docs/country-codes) to be highlighted to the top of the list of countries.

### Example

```tsx
<MuiTelInput preferredCountries={['BE', 'FR']} />
```

## `continents`

- Type: `MuiTelInputContinent[]`
- Default: `undefined`

[Continent codes](/docs/continent-codes) to include a group of countries.

### Example

```tsx
<MuiTelInput continents={['EU', 'OC']} />
```

## `disableDropdown`

- Type: `boolean`
- Default: `false`

No country list / The current flag is a `span` instead of a `button`.

### Example

```tsx
<MuiTelInput disableDropdown />
```

## `disableFormatting`

- Type: `boolean`
- Default: `false`

Remove format (spaces..) from the input value.

### Example

```tsx
<MuiTelInput disableFormatting />
```

## `langOfCountryName`

- Type: `string`
- Default: `en`

An `Intl` locale to translate country names (see [Intl locales](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/DisplayNames)). All countries will be translated in this language.

### Example

```tsx
<MuiTelInput langOfCountryName="fr" />
```

## `formatValue`

- Type: `(value: string, countryCode: MuiTelInputCountry) => string`
- Default: `undefined`

Changes the format of the number. It receives the number as `libphonenumber-js` writes it, and its country. Keep the digits, their order and the calling code: change only what separates them.

It is not called when [`disableFormatting`](#disableformatting) is `true`.

### Example

```tsx
// +1 213 373 4253 becomes +1 213-373-4253
const formatValue = (value, countryCode) => {
  return countryCode === 'US'
    ? value.replace(/(\d{3}) (\d{1,3}) ?(\d*)$/, (_, ...groups) => groups.slice(0, 3).filter(Boolean).join('-'))
    : value
}

<MuiTelInput formatValue={formatValue} />
```

## `withExtension`

- Type: `boolean`
- Default: `false`

Adds a second field for the extension of the number. The value given to [`onChange`](#onchange) becomes `+1 213 373 4253 ext. 42`, which `matchIsValidTel` accepts, and `info.extension` holds `42`.

Store the whole value, not `info.numberValue`, which has no extension. The [`value`](#value) prop accepts the usual forms: `ext. 42`, `extension 42`, `x42`, `#42` and `;ext=42`.

### Example

```tsx
<MuiTelInput withExtension defaultCountry="US" />
```

## `disableSearch`

- Type: `boolean`
- Default: `false`

Hides the search field of the list of countries. The arrow keys still move in the list.

### Example

```tsx
<MuiTelInput disableSearch onlyCountries={['FR', 'BE']} />
```

## `noOptionsText`

- Type: `React.ReactNode`
- Default: `'No country found'`

What to display when no country matches the search.

### Example

```tsx
<MuiTelInput noOptionsText="Aucun pays trouvé" />
```

## `slots`, `slotProps`, `classes`

See [Customization](/docs/css/).
