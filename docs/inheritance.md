> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-tel-input/llms.txt

# TextField inheritance

> The props of the MUI TextField that MuiTelInput accepts, and those it refuses.

`MuiTelInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](https://viclafouch.github.io/mui-tel-input/docs/css.md#slotprops).

### Example

```jsx
<MuiTelInput size="small" variant="outlined" disabled />
```

`onCopy` runs before the copy, which drops the spaces of the number. Call `event.preventDefault()` in it to copy something else.
