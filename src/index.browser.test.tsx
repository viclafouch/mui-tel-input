import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import {
  MuiTelInput,
  type MuiTelInputInfo,
  type MuiTelInputProps,
  telInputClasses
} from './index'
import {
  ControlledTelInput,
  DigitsTelInput,
  NationalTelInput
} from './test/controlled-tel-input'
import {
  getFlagButton,
  getInput,
  getInputElement,
  selectCountry,
  typeText
} from './test/utils'

type ChangeHandler = NonNullable<MuiTelInputProps['onChange']>

function joinWithDashes(value: string, isoCode: string) {
  return { US: value.replaceAll(' ', '-') }[isoCode] ?? value
}

describe('components/MuiTelInput value', () => {
  it('should format the typed number and give its details', async () => {
    const handleChange = vi.fn<ChangeHandler>()
    await render(<ControlledTelInput onChange={handleChange} />)
    await typeText('+12133734253')

    await expect.element(getInput()).toHaveValue('+1 213 373 4253')
    expect(handleChange).toHaveBeenLastCalledWith('+1 213 373 4253', {
      countryCallingCode: '1',
      countryCode: 'US',
      nationalNumber: '2133734253',
      numberType: 'FIXED_LINE_OR_MOBILE',
      numberValue: '+12133734253',
      extension: null,
      reason: 'input'
    })
  })

  it('should give the details of a national value on blur', async () => {
    const handleInfo = vi.fn<(info: MuiTelInputInfo) => void>()
    await render(
      <ControlledTelInput
        value="0626922631"
        defaultCountry="FR"
        onBlur={(_event, info) => {
          handleInfo(info)
        }}
      />
    )
    await getInput().click()
    await userEvent.tab()

    expect(handleInfo).toHaveBeenCalledWith(
      expect.objectContaining({ numberValue: '+33626922631' })
    )
  })

  it('should keep its digits when the parent stores them without the plus', async () => {
    await render(<DigitsTelInput />)
    await typeText('612345678')

    await expect.element(getInput()).toHaveValue('33 6 12 34 56 78')
  })

  it('should keep the digits of another country when the parent stores them without the plus', async () => {
    const handleChange = vi.fn<ChangeHandler>()
    await render(<DigitsTelInput onChange={handleChange} />)
    await selectCountry('GB')
    await typeText('2079460000')

    expect(handleChange).toHaveBeenLastCalledWith(
      '+44 20 7946 0000',
      expect.objectContaining({ countryCode: 'GB' })
    )
  })

  it('should format a number that belongs to no country', async () => {
    await render(<ControlledTelInput defaultCountry="FR" />)
    await getInput().click()
    await userEvent.keyboard('{ControlOrMeta>}a{/ControlOrMeta}+80012345678')

    await expect.element(getInput()).toHaveValue('+800 1234 5678')
  })

  it('should accept the number of a country that the list shows', async () => {
    await render(
      <ControlledTelInput onlyCountries={['US']} continents={['EU']} />
    )
    await selectCountry('US')
    await typeText('213')

    await expect.element(getInput()).toHaveValue('+1 213')
    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/United States selected$/u)
  })

  it('should not format with disableFormatting', async () => {
    const handleChange = vi.fn<ChangeHandler>()
    await render(
      <ControlledTelInput
        disableFormatting
        defaultCountry="FR"
        onChange={handleChange}
      />
    )
    await typeText('626')

    await expect.element(getInput()).toHaveValue('+33626')
    expect(handleChange).toHaveBeenLastCalledWith(
      '+33626',
      expect.objectContaining({ countryCode: 'FR', nationalNumber: '626' })
    )
  })

  it('should format with formatValue, typed or given', async () => {
    const { rerender } = await render(
      <ControlledTelInput formatValue={joinWithDashes} defaultCountry="US" />
    )
    await typeText('2133734253')

    await expect.element(getInput()).toHaveValue('+1-213-373-4253')

    await rerender(
      <MuiTelInput
        label="Phone"
        formatValue={joinWithDashes}
        value="+12133734254"
      />
    )

    await expect.element(getInput()).toHaveValue('+1-213-373-4254')
  })

  it('should follow the value of the parent without calling onChange', async () => {
    const handleChange = vi.fn<ChangeHandler>()
    const { rerender } = await render(
      <MuiTelInput label="Phone" value="+328732" onChange={handleChange} />
    )

    await expect.element(getInput()).toHaveValue('+32 87 32')

    await rerender(
      <MuiTelInput label="Phone" value="+338732" onChange={handleChange} />
    )

    await expect.element(getInput()).toHaveValue('+33 873 2')
    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/France selected$/u)
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('should show the calling code when the value becomes empty', async () => {
    const { rerender } = await render(
      <MuiTelInput label="Phone" defaultCountry="BE" value="+328732" />
    )
    await rerender(<MuiTelInput label="Phone" defaultCountry="BE" value="" />)

    await expect.element(getInput()).toHaveValue('+32')
  })

  it('should announce the new calling code when defaultCountry changes', async () => {
    const handleChange = vi.fn<ChangeHandler>()
    const { rerender } = await render(
      <ControlledTelInput defaultCountry="FR" onChange={handleChange} />
    )

    await expect.element(getInput()).toHaveValue('+33')

    await rerender(
      <ControlledTelInput defaultCountry="BE" onChange={handleChange} />
    )

    await expect.element(getInput()).toHaveValue('+32')
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(handleChange).toHaveBeenCalledWith(
      '+32',
      expect.objectContaining({ countryCode: 'BE', reason: 'country' })
    )
  })

  it.each([
    { onlyCountries: ['BE'] },
    { excludedCountries: ['FR'] },
    { continents: ['SA'] }
  ] satisfies MuiTelInputProps[])(
    'should show a number refused by %o without a country',
    async (props) => {
      const handleChange = vi.fn<ChangeHandler>()
      await render(<ControlledTelInput {...props} onChange={handleChange} />)
      await typeText('+33 6 26')

      await expect.element(getInput()).toHaveValue('+33626')
      await expect
        .element(getFlagButton())
        .toHaveAccessibleName('Select a country')
      expect(handleChange).toHaveBeenLastCalledWith(
        '+33626',
        expect.objectContaining({ countryCode: null, nationalNumber: null })
      )
    }
  )

  it('should change the country with the calling code', async () => {
    await render(<ControlledTelInput defaultCountry="FR" />)
    await typeText('{Backspace}2')

    await expect.element(getInput()).toHaveValue('+32')
    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/Belgium selected$/u)
  })
})

describe('components/MuiTelInput forceCallingCode', () => {
  it('should keep the calling code out of the input', async () => {
    const handleChange = vi.fn<ChangeHandler>()
    await render(
      <ControlledTelInput
        defaultCountry="FR"
        forceCallingCode
        onChange={handleChange}
      />
    )
    await typeText('626922631')

    await expect.element(getInput()).toHaveValue('6 26 92 26 31')
    await expect.element(page.getByText('+33')).toBeVisible()
    expect(handleChange).toHaveBeenLastCalledWith(
      '+33 6 26 92 26 31',
      expect.objectContaining({ numberValue: '+33626922631' })
    )
  })

  it('should take the country of a typed international number', async () => {
    await render(<ControlledTelInput defaultCountry="SE" forceCallingCode />)
    await typeText('+358 40 123456')

    await expect.element(getInput()).toHaveValue('40 123456')
    await expect.element(page.getByText('+358')).toBeVisible()
  })

  it('should follow the value and the defaultCountry of the parent', async () => {
    const { rerender } = await render(
      <MuiTelInput
        label="Phone"
        forceCallingCode
        defaultCountry="US"
        value="+33626"
      />
    )

    await expect.element(getInput()).toHaveValue('6 26')

    await rerender(
      <MuiTelInput
        label="Phone"
        forceCallingCode
        defaultCountry="BE"
        value=""
      />
    )

    await expect.element(getInput()).toHaveValue('')
    await expect.element(page.getByText('+32')).toBeVisible()
  })
})

describe('components/MuiTelInput shared calling codes', () => {
  it('should keep the selected country, in onChange too', async () => {
    const handleChange = vi.fn<ChangeHandler>()
    await render(
      <ControlledTelInput defaultCountry="US" onChange={handleChange} />
    )
    await selectCountry('CA')
    await typeText('2133734253')

    await expect.element(getInput()).toHaveValue('+1 213 373 4253')
    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/Canada selected$/u)
    expect(handleChange).toHaveBeenLastCalledWith(
      '+1 213 373 4253',
      expect.objectContaining({ countryCode: 'CA' })
    )
  })

  it.each([
    { text: '+1 213', isoCode: 'US', country: 'United States' },
    { text: '+1 204 234 5678', isoCode: 'CA', country: 'Canada' },
    { text: '+44 791', isoCode: 'GB', country: 'United Kingdom' },
    { text: '+590', isoCode: 'GP', country: 'Guadeloupe' }
  ])(
    'should leave France for $country when $text is typed',
    async ({ text, isoCode, country }) => {
      const handleChange = vi.fn<ChangeHandler>()
      await render(
        <ControlledTelInput defaultCountry="FR" onChange={handleChange} />
      )
      await getInput().click()
      await userEvent.keyboard(`{ControlOrMeta>}a{/ControlOrMeta}${text}`)

      await expect.element(getInput()).toHaveValue(text)
      await expect
        .element(getFlagButton())
        .toHaveAccessibleName(`Select a country, ${country} selected`)
      expect(handleChange).toHaveBeenLastCalledWith(
        text,
        expect.objectContaining({ countryCode: isoCode })
      )
    }
  )

  it('should keep a guessed country once the user selects it', async () => {
    await render(<ControlledTelInput defaultCountry="FR" />)
    await getInput().click()
    await userEvent.keyboard('{ControlOrMeta>}a{/ControlOrMeta}+1')
    await selectCountry('US')
    await typeText('2042345678')

    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/United States selected$/u)
  })

  it('should keep the default country of a value that is only its calling code', async () => {
    await render(<ControlledTelInput value="+1" defaultCountry="CA" />)
    await typeText('2133734253')

    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/Canada selected$/u)
  })

  it('should keep the selected country when the parent stores the national number', async () => {
    await render(<NationalTelInput />)
    await selectCountry('CA')

    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/Canada selected$/u)
  })

  it('should guess a country that the filters accept', async () => {
    await render(<ControlledTelInput onlyCountries={['CA', 'FR']} />)
    await typeText('+1 2')

    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/Canada selected$/u)
  })

  it('should keep the default country with forceCallingCode', async () => {
    await render(<ControlledTelInput defaultCountry="GP" forceCallingCode />)
    await typeText('690123456')

    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/Guadeloupe selected$/u)
  })
})

describe('components/MuiTelInput in a form', () => {
  it.each([
    { defaultValue: '+33 6 2', expected: '+33 6 26' },
    {
      defaultValue: '+33 6 2',
      forceCallingCode: true,
      defaultCountry: 'FR',
      expected: '+33 6 26'
    },
    {
      defaultValue: '+33 6 2 ext. 42',
      withExtension: true,
      expected: '+33 6 26 ext. 42'
    }
  ] satisfies (MuiTelInputProps & { expected: string })[])(
    'should keep its own value and send $expected',
    async ({ expected, ...props }) => {
      await render(
        <form>
          <MuiTelInput label="Phone" name="phone" {...props} />
        </form>
      )
      await typeText('6')
      const [form] = document.forms

      expect(new FormData(form).get('phone')).toBe(expected)

      form?.reset()

      await expect
        .poll(() => {
          return new FormData(form).get('phone')
        })
        .toBe(props.defaultValue)
    }
  )

  it('should send nothing for an empty field with forceCallingCode', async () => {
    await render(
      <form>
        <MuiTelInput name="phone" forceCallingCode defaultCountry="FR" />
      </form>
    )
    const [form] = document.forms

    expect(new FormData(form).get('phone')).toBe('')
  })
})

describe('components/MuiTelInput extension', () => {
  it('should sit beside the end adornment of the consumer', async () => {
    await render(
      <ControlledTelInput
        withExtension
        slotProps={{ input: { endAdornment: <span>Valid</span> } }}
      />
    )

    await expect.element(page.getByText('Valid')).toBeVisible()
    await expect
      .element(page.getByRole('textbox', { name: 'Extension' }))
      .toBeVisible()
  })

  it('should read, then write the extension of the value', async () => {
    const handleChange = vi.fn<ChangeHandler>()
    await render(
      <ControlledTelInput
        withExtension
        value="+1 213 373 4253 extension 32"
        onChange={handleChange}
      />
    )
    const extension = page.getByRole('textbox', { name: 'Extension' })

    await expect.element(getInput()).toHaveValue('+1 213 373 4253')
    await expect.element(extension).toHaveValue('32')

    await extension.click()
    await userEvent.keyboard('{End}a1')

    expect(handleChange).toHaveBeenLastCalledWith(
      '+1 213 373 4253 ext. 321',
      expect.objectContaining({ extension: '321', reason: 'extension' })
    )

    await extension.clear()

    expect(handleChange).toHaveBeenLastCalledWith(
      '+1 213 373 4253',
      expect.objectContaining({ extension: null })
    )
  })
})

describe('components/MuiTelInput events and integration', () => {
  it('should give the details of the value on blur, even untouched', async () => {
    const handleInfo = vi.fn<(info: MuiTelInputInfo) => void>()
    await render(
      <ControlledTelInput
        value="+33626"
        onBlur={(_event, info) => {
          handleInfo(info)
        }}
      />
    )
    await getInput().click()
    await userEvent.tab()

    expect(handleInfo).toHaveBeenCalledWith(
      expect.objectContaining({
        countryCode: 'FR',
        nationalNumber: '626',
        reason: 'blur'
      })
    )
  })

  it('should put the caret at the end when the Tab key focuses the input', async () => {
    await render(<ControlledTelInput defaultCountry="FR" disableDropdown />)
    await userEvent.tab()

    await expect.element(getInput()).toHaveFocus()
    expect(getInputElement().selectionStart).toBe('+33'.length)
  })

  it('should keep its picker beside the slotProps of the consumer', async () => {
    const inputRef = React.createRef<HTMLDivElement>()
    await render(
      <ControlledTelInput
        value="+33626"
        slotProps={{
          input: { ref: inputRef },
          inputLabel: { className: 'from-consumer' }
        }}
      />
    )

    await expect
      .element(page.getByText('Phone').first())
      .toHaveClass('from-consumer')

    await getFlagButton().click()

    await expect.element(page.getByRole('listbox')).toBeVisible()
    expect(inputRef.current).toHaveClass('MuiInputBase-root')
  })

  it('should disable the input and the button', async () => {
    await render(<ControlledTelInput disabled />)

    await expect.element(getInput()).toBeDisabled()
    await expect.element(getFlagButton()).toBeDisabled()
  })

  it('should render no button with disableDropdown', async () => {
    await render(<ControlledTelInput defaultCountry="FR" disableDropdown />)

    expect(page.getByRole('button').elements()).toHaveLength(0)
    expect(document.querySelector(`.${telInputClasses.flag}`)).toHaveAttribute(
      'src',
      'https://flagcdn.com/w40/fr.webp'
    )
  })

  it('should read its default props from the theme', async () => {
    const components = {
      MuiButton: {},
      MuiTelInput: {
        defaultProps: { defaultCountry: 'BE' },
        styleOverrides: {
          root: {
            variants: [
              { props: { defaultCountry: 'BE' }, style: { opacity: '0.5' } }
            ]
          }
        }
      }
    }
    const theme = createTheme({ components })
    await render(
      <ThemeProvider theme={theme}>
        <ControlledTelInput classes={{ root: 'from-consumer' }} />
      </ThemeProvider>
    )

    await expect.element(getInput()).toHaveValue('+32')
    expect(document.querySelector('.from-consumer')).toHaveStyle({
      opacity: '0.5'
    })
  })

  it.each([
    { defaultCountry: 'FR', excludedCountries: ['FR'] },
    { onlyCountries: ['FR'], excludedCountries: ['FR'] },
    { defaultCountry: 'FR', onlyCountries: ['BE'] },
    { defaultCountry: 'FR', continents: ['NA'] }
  ] satisfies MuiTelInputProps[])(
    'should warn about the contradiction of %o',
    async (props) => {
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {})
      await render(<ControlledTelInput {...props} />)

      expect(consoleError).toHaveBeenCalledTimes(1)
      expect(consoleError).toHaveBeenCalledWith(
        expect.stringContaining('[mui-tel-input] Not expected')
      )
    }
  )
})
