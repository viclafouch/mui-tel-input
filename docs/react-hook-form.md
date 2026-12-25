> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-tel-input/llms.txt

# React Hook Form

> Use MuiTelInput in a form of React Hook Form, with validation.

`MuiTelInput` in a form of [React Hook Form](https://react-hook-form.com/):

```tsx
import React from 'react'
import Button from '@mui/material/Button'
import { MuiTelInput, matchIsValidTel } from 'mui-tel-input'
import { Controller, useForm } from 'react-hook-form'

const App = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      tel: ''
    }
  })

  const onSubmit = (data) => {
    alert(JSON.stringify(data))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="tel"
        control={control}
        rules={{ validate: (tel) => matchIsValidTel(tel, { onlyCountries: ['FR'] }) }}
        render={({ field: { ref, ...field }, fieldState }) => (
          <MuiTelInput
            {...field}
            inputRef={ref}
            onlyCountries={['FR']}
            helperText={fieldState.invalid ? 'Phone number is invalid' : ''}
            error={fieldState.invalid}
          />
        )}
      />
      <div>
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Submit
        </Button>
      </div>
    </form>
  )
}
```

[![Open in CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/react-hook-form-with-mui-tel-input-o530m7?fontsize=14&hidenavigation=1&theme=dark)
