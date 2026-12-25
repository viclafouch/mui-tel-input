---
description: The props of the MUI TextField that MuiTelInput accepts, and those it refuses.
sidebar_position: 4
---

# TextField inheritance

`MuiTelInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](./css.md#slotprops).

### Example

```jsx
<MuiTelInput size="small" variant="outlined" disabled />
```

`onCopy` runs before the copy, which drops the spaces of the number. Call `event.preventDefault()` in it to copy something else.
