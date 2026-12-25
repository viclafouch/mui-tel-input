---
sidebar_position: 6
---

# CSS

Like any component, if you want to override a component's styles using custom classes, you can use the `className` prop.

```jsx
<MuiTelInput className="my-class-name" />
```

Then, you can use the different global class names (see below) to target an element of `MuiTelInput`.
Classes are also abstracted and exported as `classes`, to keep a stable interface for consumers.

| 	Global class                          | exported constant           | Description                                                                                            |
|----------------------------------------|-----------------------------|--------------------------------------------------------------------------------------------------------|
| `.MuiTelInput-TextField`               | `classes.textField`         | 	Styles applied to the root element.                                                                   |
| `.MuiTelInput-IconButton`              | `classes.flagButton`        | 	Styles applied to the [IconButton](https://mui.com/material-ui/api/icon-button/) of the current flag. |
| `.MuiTelInput-Flag`                    | `classes.flagContainer`     | 	Styles applied to the element around the image of a flag.                                             |
| `.MuiTelInput-FlagImg`              | `classes.flagImg`           | 	Styles applied to the image within a flag element.                                                    |
| `.MuiTelInput-Menu`                    | `classes.menu`              | 	Styles applied to the [Popover](https://mui.com/material-ui/api/popover/) of the list.                           |
| `.MuiTelInput-MenuItem`                | `classes.menuItem`          | 	Styles applied to a country of the list.                   |
| `.MuiTelInput-ListItemIcon-flag`       | `classes.listItemIconFlag`  | 	Styles applied to the flag of a country of the list  |
| `.MuiTelInput-ListItemText-country`    | `classes.listItemTextCountry` | 	Styles applied to the name of a country of the list  |
| `.MuiTelInput-Typography-calling-code` | `classes.callingCode`       | 	Styles applied to the calling code of a country of the list                                                     |
| `.MuiTelInput-DropdownIcon` | `classes.dropdownIcon` | Styles applied to the element around the [dropdown icon](/docs/api-reference/#dropdownicon). |
| `.MuiTelInput-SearchField` | `classes.searchField` | Styles applied to the search field of the list. |
| `.MuiTelInput-ExtensionField` | `classes.extensionField` | Styles applied to the field of the [extension](/docs/api-reference/#withextension). |

For example: target the `.MuiTelInput-Flag` global class name to customize the current selected flag.

## Example with styled-component / emotion

```jsx
import { styled } from 'styled-components' // or emotion
import { MuiTelInput } from 'mui-tel-input'

const MuiTelInputStyled = styled(MuiTelInput)`
  & input {
    color: red;
  }
`

function MyComponent() {
  return <MuiTelInputStyled />
}
```

Or using `classes`:

```jsx
import { styled } from 'styled-components' // or emotion
import { MuiTelInput, classes } from 'mui-tel-input'

const WithStyledFlag = styled(MuiTelInput)`
  .${classes.flagContainer} > img {
    filter: grayscale(100%);
    width: 20px;
  }
`

function MyComponent() {
  return <WithStyledFlag />
}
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
        root: { maxWidth: 400 },
        popover: { marginBlockStart: 8 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, ComponentsVariants, Theme } from '@mui/material/styles'
import type { MuiTelInputProps } from 'mui-tel-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiTelInput: 'root' | 'popover' | 'extensionField'
  }

  interface ComponentsPropsList {
    MuiTelInput: Partial<MuiTelInputProps>
  }

  interface Components {
    MuiTelInput?: {
      defaultProps?: ComponentsPropsList['MuiTelInput']
      styleOverrides?: ComponentsOverrides<Theme>['MuiTelInput']
      variants?: ComponentsVariants['MuiTelInput']
    }
  }
}
```
