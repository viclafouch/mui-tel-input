---
sidebar_position: 1
---

# Getting Started

## Install
```bash
npm install mui-tel-input
```

This package requires the following peer dependencies:

- `@mui/material` >= 9.0.0
- `@emotion/react` >= 11.5.0
- `@emotion/styled` >= 11.3.0
- `react` >= 19.0.0
- `react-dom` >= 19.0.0

## Simple usage

Here is a simple usage for using the component:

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

## Next.js integration

The components carry `'use client'`: import them from a Server Component or a Client Component, with nothing to configure.

## Congratulations !

That's all, now let's deep dive into the [props](/docs/api-reference).