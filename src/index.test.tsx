import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  closeFlagsMenu,
  expectButtonContainsCallingCode,
  expectButtonIsFlagOf,
  expectButtonNotIsFlagOf,
  getButtonElement,
  getCountryOption,
  getInputElement,
  queryCountryOption,
  selectCountry,
  typeInInputElement
} from '@shared/test-utils'
import { fireEvent, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  MuiTelInput,
  type MuiTelInputCountry,
  type MuiTelInputInfo,
  type MuiTelInputProps
} from './index'

type MuiTelWrapperProps = MuiTelInputProps

const EU_COUNTRIES_COUNT = 53

const MuiTelWrapper = ({ onChange, ...rest }: MuiTelWrapperProps) => {
  const [state, setState] = React.useState<string | undefined>()

  const handleChange = (newValue: string, info: MuiTelInputInfo) => {
    setState(newValue)
    onChange?.(newValue, info)
  }

  return <MuiTelInput value={state} onChange={handleChange} {...rest} />
}

describe('components/MuiTelInput', () => {
  it('should render correctly', () => {
    render(<MuiTelWrapper />)

    expect(getInputElement()).toBeInTheDocument()
  })

  describe('props/ref', () => {
    it('should assign ref object', () => {
      const ref = React.createRef<HTMLDivElement>()
      render(<MuiTelInput value="" ref={ref} />)

      expect(ref.current).toBeInstanceOf(HTMLDivElement)
    })

    it('should call ref function', () => {
      const ref = vi.fn(() => {})
      render(<MuiTelInput value="" ref={ref} />)

      expect(ref).toHaveBeenCalledWith(expect.any(HTMLDivElement))
    })
  })

  describe('props/inputRef', () => {
    it('should assign or call inputRef prop', () => {
      const ref = React.createRef<HTMLInputElement>()
      render(<MuiTelWrapper inputRef={ref} />)

      expect(ref.current).toBeInstanceOf(HTMLInputElement)

      const refCallback = vi.fn(() => {})
      render(<MuiTelWrapper inputRef={refCallback} />)

      expect(refCallback).toHaveBeenCalledWith(expect.any(HTMLInputElement))
    })
  })

  describe('prop/defaultCountry', () => {
    it('should displayed the calling code of the defaultCuntry prop', () => {
      render(<MuiTelWrapper defaultCountry="FR" />)
      const inputElement = getInputElement()

      expect(inputElement.value).toBe('+33')
    })

    it('should update the inputValue if the defaultCountry prop changes', () => {
      const { rerender } = render(<MuiTelWrapper defaultCountry="FR" />)

      expect(getInputElement().value).toBe('+33')

      rerender(<MuiTelWrapper defaultCountry="BE" />)

      expect(getInputElement().value).toBe('+32')
    })
  })

  describe('prop/disableDropdown', () => {
    it('should not displayed the button if disableDropdown is true', () => {
      const screen = render(<MuiTelWrapper disableDropdown />)
      const button = screen.queryByRole('button')

      expect(button).toBeNull()
    })
  })

  describe('prop/disableFormatting', () => {
    it('should not format initial value if disableFormatting is true', () => {
      render(<MuiTelWrapper disableFormatting value="+33626" />)
      expectButtonIsFlagOf('FR')

      expect(getInputElement().value).toBe('+33626')
    })

    it('should not format value if disableFormatting is true', async () => {
      const callbackOnChange = vi.fn(() => {})
      render(
        <MuiTelWrapper
          onChange={callbackOnChange}
          disableFormatting
          defaultCountry="FR"
        />
      )
      expectButtonIsFlagOf('FR')
      await typeInInputElement('626')

      expect(getInputElement().value).toBe('+33626')
      expect(callbackOnChange).toHaveBeenLastCalledWith('+33626', {
        countryCallingCode: '33',
        countryCode: 'FR',
        nationalNumber: '626',
        numberType: null,
        numberValue: '+33626',
        reason: 'input'
      })
    })
  })

  describe('prop/onDoubleClick', () => {
    it('should fire the onDoubleClick callback prop', () => {
      const callback = vi.fn(() => {})
      const screen = render(<MuiTelWrapper onDoubleClick={callback} />)
      const input = screen.getByRole('textbox')
      fireEvent.doubleClick(input)

      expect(callback).toHaveBeenCalledTimes(1)
    })
  })

  describe('prop/onFocus', () => {
    it('should fire the onFocus callback prop', () => {
      const callback = vi.fn(() => {})

      const screen = render(<MuiTelWrapper onFocus={callback} />)
      const input = screen.getByRole('textbox')

      fireEvent.focus(input)

      expect(callback).toHaveBeenCalledTimes(1)
    })
  })

  describe('prop/forceCallingCode', () => {
    it('should not contain +33 in input value, but in adornment', () => {
      render(
        <MuiTelWrapper
          defaultCountry="BE"
          forceCallingCode
          disableFormatting
          value="+33626922765"
        />
      )

      expect(getInputElement().value).toBe('626922765')

      expectButtonIsFlagOf('FR')
      expectButtonContainsCallingCode('33')
    })

    it('should fill correctly the input', async () => {
      render(<MuiTelWrapper defaultCountry="FR" forceCallingCode />)
      await typeInInputElement('626922635')

      expect(getInputElement().value).toBe('6 26 92 26 35')

      expectButtonIsFlagOf('FR')
      expectButtonContainsCallingCode('33')
    })

    it('should display US country if `defaultCountry` is not provided', () => {
      render(<MuiTelWrapper forceCallingCode defaultCountry="US" />)
      expectButtonIsFlagOf('US')
      expectButtonContainsCallingCode('1')

      expect(getInputElement().value).toBe('')
    })

    it('should give same value on the onChange callback', async () => {
      const callbackOnChange = vi.fn(() => {})

      render(
        <MuiTelWrapper
          defaultCountry="FR"
          forceCallingCode
          onChange={callbackOnChange}
        />
      )
      await typeInInputElement('626922631')

      expect(callbackOnChange).toHaveBeenCalledWith('+33 6 26 92 26 31', {
        countryCallingCode: '33',
        countryCode: 'FR',
        nationalNumber: '626922631',
        numberType: null,
        numberValue: '+33626922631',
        reason: 'input'
      })
    })

    it('should update the country and isoCode if the defaultCountry prop changes', () => {
      const { rerender } = render(
        <MuiTelWrapper forceCallingCode defaultCountry="FR" />
      )
      expectButtonIsFlagOf('FR')
      expectButtonContainsCallingCode('33')
      rerender(<MuiTelWrapper forceCallingCode defaultCountry="BE" />)
      expectButtonIsFlagOf('BE')
      expectButtonContainsCallingCode('32')

      expect(getInputElement().value).toBe('')
    })

    it('should update the inputValue if rerender a new value', () => {
      const { rerender } = render(
        <MuiTelWrapper forceCallingCode defaultCountry="US" value="+33626" />
      )
      expectButtonIsFlagOf('FR')
      expectButtonContainsCallingCode('33')

      expect(getInputElement().value).toBe('6 26')

      rerender(
        <MuiTelWrapper defaultCountry="US" forceCallingCode value="+32721" />
      )
      expectButtonIsFlagOf('BE')
      expectButtonContainsCallingCode('32')

      expect(getInputElement().value).toBe('72 1')
    })

    it('should remove the country code on paste', async () => {
      const user = userEvent.setup()
      render(<MuiTelWrapper defaultCountry="FI" forceCallingCode />)
      await user.click(getInputElement())
      await user.paste('+358 40 123456')

      expect(getInputElement().value).toBe('40 123456')

      expectButtonIsFlagOf('FI')
      expectButtonContainsCallingCode('358')
    })

    it('should remove the country code on input', async () => {
      render(<MuiTelWrapper defaultCountry="FI" forceCallingCode />)
      await typeInInputElement('+358 40 123456')

      expect(getInputElement().value).toBe('40 123456')

      expectButtonIsFlagOf('FI')
      expectButtonContainsCallingCode('358')
    })

    it('should remove the country code on paste, non-default country', async () => {
      const user = userEvent.setup()
      render(<MuiTelWrapper defaultCountry="SE" forceCallingCode />)
      await user.click(getInputElement())
      await user.paste('+358 40 123456')

      expect(getInputElement().value).toBe('40 123456')

      expectButtonIsFlagOf('FI')
      expectButtonContainsCallingCode('358')
    })

    it('should remove the country code on input, non-default country', async () => {
      render(<MuiTelWrapper defaultCountry="SE" forceCallingCode />)
      await typeInInputElement('+358 40 123456')

      expect(getInputElement().value).toBe('40 123456')

      expectButtonIsFlagOf('FI')
      expectButtonContainsCallingCode('358')
    })
  })
})

describe('components/MuiTelInput selection and value props', () => {
  describe('prop/onChange', () => {
    it('should call onChange callback when the defaultCountry prop changes', () => {
      const callbackOnChange = vi.fn(() => {})
      const { rerender } = render(
        <MuiTelWrapper defaultCountry="FR" onChange={callbackOnChange} />
      )
      rerender(
        <MuiTelWrapper defaultCountry="BE" onChange={callbackOnChange} />
      )

      expect(callbackOnChange).toHaveBeenCalledWith('+32', {
        countryCallingCode: '32',
        countryCode: 'BE',
        nationalNumber: '',
        numberType: null,
        numberValue: '+32',
        reason: 'country'
      })
    })

    it('should call the onChange callback when we select a different country', async () => {
      const callbackOnChange = vi.fn(() => {})
      render(<MuiTelWrapper defaultCountry="FR" onChange={callbackOnChange} />)
      await selectCountry('BE')

      expect(callbackOnChange).toHaveBeenCalledWith('+32', {
        countryCallingCode: '32',
        countryCode: 'BE',
        nationalNumber: '',
        numberType: null,
        numberValue: '+32',
        reason: 'country'
      })
    })

    it('should not call the onChange callback prop when we select the same country', async () => {
      const callbackOnChange = vi.fn(() => {})
      render(<MuiTelWrapper defaultCountry="BE" onChange={callbackOnChange} />)
      await selectCountry('BE')

      expect(callbackOnChange).not.toHaveBeenCalled()
    })

    it('should call the onChange callback prop when user type a number', async () => {
      const callbackOnChange = vi.fn(() => {})
      render(<MuiTelWrapper defaultCountry="BE" onChange={callbackOnChange} />)
      const typedDigits = '626'
      await typeInInputElement(typedDigits)

      expect(callbackOnChange).toHaveBeenCalledTimes(typedDigits.length)
    })

    it('should not call onChange on mount with a prop value', () => {
      const callbackOnChange = vi.fn(() => {})
      render(<MuiTelWrapper value="+328732" onChange={callbackOnChange} />)

      expect(callbackOnChange).not.toHaveBeenCalled()
    })

    it('should not call onChange if prop value has changed', () => {
      const callbackOnChange = vi.fn(() => {})
      const { rerender } = render(
        <MuiTelWrapper value="+328732" onChange={callbackOnChange} />
      )
      rerender(<MuiTelWrapper value="+328732767" onChange={callbackOnChange} />)

      expect(callbackOnChange).not.toHaveBeenCalled()
    })

    it('should get correct params from the onChange callback', async () => {
      const callbackOnChange = vi.fn(() => {})
      render(<MuiTelWrapper onChange={callbackOnChange} />)
      await typeInInputElement('+33626')

      expect(callbackOnChange).toHaveBeenLastCalledWith('+33 6 26', {
        countryCallingCode: '33',
        countryCode: 'FR',
        nationalNumber: '626',
        numberType: null,
        numberValue: '+33626',
        reason: 'input'
      })
    })

    it('should get correct numberType from the onChange callback', async () => {
      const callbackOnChange = vi.fn(() => {})
      render(<MuiTelWrapper onChange={callbackOnChange} />)
      await typeInInputElement('+12133734253')

      expect(callbackOnChange).toHaveBeenLastCalledWith('+1 213 373 4253', {
        countryCallingCode: '1',
        countryCode: 'US',
        nationalNumber: '2133734253',
        numberType: 'FIXED_LINE_OR_MOBILE',
        numberValue: '+12133734253',
        reason: 'input'
      })
    })
  })

  describe('prop/focusOnSelectCountry', () => {
    it('should auto focus when focusOnSelectCountry is true and select country', async () => {
      render(<MuiTelWrapper focusOnSelectCountry />)
      await selectCountry('FR')

      expect(getInputElement()).toHaveFocus()
    })
  })

  describe('prop/disabled', () => {
    it('should button and input be disabled when disabled props is true', () => {
      render(<MuiTelWrapper disabled />)

      expect(getInputElement()).toBeDisabled()
      expect(getButtonElement()).toBeDisabled()
    })
  })

  describe('prop/excludedCountries', () => {
    it('should not displayed excluded countries in the flags list', async () => {
      const user = userEvent.setup()
      const screen = render(<MuiTelWrapper excludedCountries={['FR', 'BE']} />)
      await user.click(getButtonElement())

      expect(screen.getAllByRole('option').length).toBeGreaterThan(0)
      expect(queryCountryOption('FR')).toBeNull()
      expect(queryCountryOption('BE')).toBeNull()
    })

    it('should not display excluded country flag and not format the value', async () => {
      render(<MuiTelWrapper excludedCountries={['FR']} />)
      await typeInInputElement('+33 6 26')

      expect(getInputElement().value).toBe('+33626')

      expectButtonNotIsFlagOf('FR')
    })
  })

  describe('prop/onlyCountries', () => {
    it('should not accept FR value if is not an only country', async () => {
      render(<MuiTelWrapper onlyCountries={['BE']} />)
      await typeInInputElement('+33 6 26')

      expect(getInputElement().value).toBe('+33626')

      expectButtonNotIsFlagOf('FR')
    })

    it('should only displayed only countries', async () => {
      const onlyCountries: MuiTelInputCountry[] = ['FR', 'BE', 'GB']
      const user = userEvent.setup()
      const screen = render(<MuiTelWrapper onlyCountries={onlyCountries} />)
      await user.click(getButtonElement())

      expect(getCountryOption('FR')).toBeInTheDocument()
      expect(getCountryOption('BE')).toBeInTheDocument()
      expect(getCountryOption('GB')).toBeInTheDocument()
      expect(screen.getAllByRole('option')).toHaveLength(onlyCountries.length)
    })
  })

  describe('prop/continents', () => {
    it('should only displayed the correct countries of the country', async () => {
      const user = userEvent.setup()
      const screen = render(<MuiTelWrapper continents={['EU']} />)
      await user.click(getButtonElement())

      expect(screen.getAllByRole('option')).toHaveLength(EU_COUNTRIES_COUNT)
    })

    it('should not accept FR number when continents not include EU', async () => {
      render(<MuiTelWrapper continents={['SA']} />)
      await typeInInputElement('+33 6 26')
      expectButtonNotIsFlagOf('FR')

      expect(getInputElement().value).toBe('+33626')
    })
  })

  describe('prop/value', () => {
    it('should work if value is undefined', () => {
      const { rerender } = render(<MuiTelWrapper value={undefined} />)
      rerender(<MuiTelWrapper value="+32" />)

      expect(getInputElement().value).toBe('+32')

      expectButtonIsFlagOf('BE')
    })

    it('should show value even if the phone number is invalid', () => {
      render(<MuiTelWrapper defaultCountry="US" value="+132323232322323" />)
      expectButtonIsFlagOf('US')

      expect(getInputElement().value).toBe('+1 32323232322323')
    })

    it('should display the calling code when the value prop become empty', () => {
      const { rerender } = render(
        <MuiTelWrapper defaultCountry="BE" value="+328732" />
      )
      rerender(<MuiTelWrapper defaultCountry="BE" value="" />)

      expect(getInputElement().value).toBe('+32')

      expectButtonIsFlagOf('BE')
    })

    it('should change the input value if value prop has been updated', () => {
      const { rerender } = render(
        <MuiTelWrapper defaultCountry="BE" value="+328732" />
      )

      expect(getInputElement().value).toBe('+32 87 32')

      rerender(<MuiTelWrapper defaultCountry="BE" value="+328732767" />)

      expect(getInputElement().value).toBe('+32 87 32 76 7')
    })

    it('should change the country if prop value has changed with new country', () => {
      const { rerender } = render(
        <MuiTelWrapper defaultCountry="BE" value="+328732" />
      )
      rerender(<MuiTelWrapper defaultCountry="BE" value="+338732" />)

      expect(getInputElement().value).toBe('+33 873 2')

      expectButtonIsFlagOf('FR')
    })
  })
})

describe('components/MuiTelInput interactions', () => {
  describe('flags Menu', () => {
    it('should open flags menu', async () => {
      const user = userEvent.setup()
      const screen = render(<MuiTelWrapper />)

      expect(screen.queryByRole('listbox')).toBeNull()

      await user.click(getButtonElement())

      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })

    it('should close flags menu', async () => {
      const user = userEvent.setup()
      const screen = render(<MuiTelWrapper />)
      await user.click(getButtonElement())

      expect(screen.getByRole('listbox')).toBeInTheDocument()

      await closeFlagsMenu()

      expect(screen.queryByRole('listbox')).toBeNull()
    })

    it('should anchor to input element ignoring helper text', async () => {
      const user = userEvent.setup()
      const screen = render(
        <MuiTelWrapper helperText="helpertext" onlyCountries={['US', 'GB']} />
      )
      const inputElement = getInputElement()
      await user.click(getButtonElement())

      const inputRect = inputElement.getBoundingClientRect()
      const menuRect = screen.getByRole('listbox').getBoundingClientRect()
      const helperRect = screen.getByText('helpertext').getBoundingClientRect()

      expect(menuRect.top).toBeGreaterThanOrEqual(inputRect.bottom)
      expect(menuRect.bottom).toBeLessThanOrEqual(helperRect.top)
    })
  })

  it('should display in correct format FR number', async () => {
    render(<MuiTelWrapper defaultCountry="FR" />)
    const { result } = await typeInInputElement('626922631')

    expect(result).toBe('+33 6 26 92 26 31')
  })

  it('should display the new calling of the new selected country flag, keeping original number', async () => {
    render(<MuiTelWrapper disableFormatting />)
    await typeInInputElement('+33626922631')
    expectButtonIsFlagOf('FR')
    await selectCountry('BE')

    expect(getInputElement().value).toBe('+32626922631')

    expectButtonIsFlagOf('BE')
  })

  it('should change flag if we change the calling code', async () => {
    const user = userEvent.setup()
    render(<MuiTelWrapper defaultCountry="FR" />)
    await user.clear(getInputElement())
    const { result } = await typeInInputElement('32')

    expect(result).toBe('+32')

    expectButtonIsFlagOf('BE')
  })

  it('should select the value of the input when double click on it', () => {
    render(<MuiTelWrapper defaultCountry="FR" />)
    const inputElement = getInputElement()
    fireEvent.doubleClick(inputElement)

    expect(inputElement.selectionStart).toBe(0)
    expect(inputElement.selectionEnd).toBe('+33'.length)
  })

  it('should reset value to calling code if the prop value become empty AND the defaultCountry change', async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <MuiTelWrapper defaultCountry="BE" value="+328732" />
    )
    const inputElement = getInputElement()
    await user.clear(inputElement)
    rerender(<MuiTelWrapper defaultCountry="FR" value="" />)

    expect(getInputElement().value).toBe('+33')

    expectButtonIsFlagOf('FR')
  })

  describe('shared calling codes', () => {
    it('should preserve selected country when calling code is shared (#185)', async () => {
      render(<MuiTelWrapper defaultCountry="US" />)
      expectButtonIsFlagOf('US')
      await selectCountry('CA')
      expectButtonIsFlagOf('CA')
      await typeInInputElement('6135551234')
      expectButtonIsFlagOf('CA')

      expect(getInputElement().value).toBe('+1 613 555 1234')
    })

    it('should preserve country in onChange info for shared calling codes (#181)', async () => {
      const callbackOnChange =
        vi.fn<NonNullable<MuiTelInputProps['onChange']>>()
      render(<MuiTelWrapper defaultCountry="US" onChange={callbackOnChange} />)
      await selectCountry('CA')
      await typeInInputElement('6135551234')
      const lastInfo = callbackOnChange.mock.lastCall?.[1]

      expect(lastInfo?.countryCode).toBe('CA')
    })

    it('should preserve selected country with forceCallingCode for shared codes (#190)', async () => {
      render(
        <MuiTelWrapper defaultCountry="GP" forceCallingCode disableFormatting />
      )
      expectButtonIsFlagOf('GP')
      await typeInInputElement('690123456')
      expectButtonIsFlagOf('GP')

      expect(getInputElement().value).toBe('690123456')
    })
  })

  it('should reset clean correctly the value', async () => {
    const user = userEvent.setup()
    render(<MuiTelWrapper defaultCountry="FR" disableFormatting />)
    const inputElement = getInputElement()
    await user.clear(inputElement)
    await typeInInputElement('2')
    await selectCountry('BE')

    expect(getInputElement().value).toBe('+32')
  })
})
