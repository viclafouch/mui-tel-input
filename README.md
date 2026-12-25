<div align="center">
  <img src="https://viclafouch.github.io/mui-tel-input/img/logo.svg" height="80" alt="" />
  <h1>MUI tel input</h1>
  <p>A phone number input for <a href="https://mui.com/">MUI</a></p>
  <img src="https://github.com/viclafouch/mui-tel-input/blob/main/mui-tel-input.gif" width="100%" alt="The phone number input in use" />
</div>

```bash
npm install mui-tel-input
```

It needs MUI 9 and React 19.

```jsx
import React from 'react'
import { MuiTelInput } from 'mui-tel-input'

const MyComponent = () => {
  const [phone, setPhone] = React.useState('')

  return <MuiTelInput value={phone} onChange={(newPhone) => setPhone(newPhone)} />
}
```

[Documentation](https://viclafouch.github.io/mui-tel-input/) · [llms.txt](https://viclafouch.github.io/mui-tel-input/llms.txt) · [Releases](https://github.com/viclafouch/mui-tel-input/releases) · [MIT License](https://github.com/viclafouch/mui-tel-input/blob/main/LICENSE)
