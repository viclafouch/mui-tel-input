> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-tel-input/llms.txt

# API Reference

> Every prop of MuiTelInput, with its type, its default and an example.

The props are defined within `MuiTelInputProps`.

## `value`

- Type: `string`
- Default: `undefined`: the component keeps its own value

Start a controlled value at `''`, not at `undefined`.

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
<MuiTelInput name="phone" defaultValue="+33 6" />
```

The form receives the whole number, with its calling code and its extension.

## `onChange`

- Type: `(value: string, info: MuiTelInputInfo) => void`
- Default: `undefined`

Gets called once the user updates the tel value.

The callback gives you **2 parameters**:
  1. The new tel [value](#value) stringified
  2. The details of the number, a `MuiTelInputInfo`, `null` when they are unknown

### Example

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

## `onBlur`

- Type: `(event: React.FocusEvent<HTMLInputElement>, info: MuiTelInputInfo) => void`
- Default: `undefined`

Callback fired when the input loses focus. Provides the same `info` object as `onChange`.

### Example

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

## `defaultCountry`

- Type: `MuiTelInputCountry`
- Default: `undefined`

Sets the selected country on component mount

### Example

```tsx
<MuiTelInput defaultCountry="DE" />
```

## `forceCallingCode`

- Type: `boolean`
- Default: `false`

Displays the calling code, such as `+33`, beside the flag, where the user cannot edit it. It needs [`defaultCountry`](#defaultcountry).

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

[Country codes](https://viclafouch.github.io/mui-tel-input/docs/country-codes.md) to be included in the list of countries.

### Example

```tsx
<MuiTelInput onlyCountries={['FR', 'BE']} />
```

## `excludedCountries`

- Type: `MuiTelInputCountry[]`
- Default: `undefined`

[Country codes](https://viclafouch.github.io/mui-tel-input/docs/country-codes.md) to be excluded of the list of countries.

### Example

```tsx
<MuiTelInput excludedCountries={['CA', 'PT']} />
```

## `preferredCountries`

- Type: `MuiTelInputCountry[]`
- Default: `undefined`

[Country codes](https://viclafouch.github.io/mui-tel-input/docs/country-codes.md) to be highlighted to the top of the list of countries.

### Example

```tsx
<MuiTelInput preferredCountries={['BE', 'FR']} />
```

## `continents`

- Type: `MuiTelInputContinent[]`
- Default: `undefined`

[Continent codes](https://viclafouch.github.io/mui-tel-input/docs/continent-codes.md) to include a group of countries.

### Example

```tsx
<MuiTelInput continents={['EU', 'OC']} />
```

## `disableDropdown`

- Type: `boolean`
- Default: `false`

Removes the list of countries. The flag is an image, not a button.

### Example

```tsx
<MuiTelInput disableDropdown />
```

## `disableFormatting`

- Type: `boolean`
- Default: `false`

Removes the spaces from the value.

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

Hides the search field of the list of countries. The arrow keys move in the list.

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

See [Customization](https://viclafouch.github.io/mui-tel-input/docs/css.md).
