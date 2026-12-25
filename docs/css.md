> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-tel-input/llms.txt

# Customization

> Style MuiTelInput and replace its parts with slots, slotProps, classes and the MUI theme.

`MuiTelInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

## Slots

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

## `slotProps`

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

## `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`, except for an icon, which receives the props of an [SvgIcon](https://mui.com/material-ui/api/svg-icon/).

### Flags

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

## Classes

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

## Theme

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
