import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { ISO_CODES } from '@shared/constants/countries'
import type { MuiTelInputProps } from './index'
import { ControlledTelInput } from './test/controlled-tel-input'
import {
  getFlagButton,
  getInput,
  getOption,
  getOptionNames,
  getSearchField,
  selectCountry
} from './test/utils'

describe('components/MuiTelInput picker', () => {
  it('should list every country, with the selected one marked', async () => {
    await render(<ControlledTelInput defaultCountry="FR" />)

    expect(page.getByRole('listbox').elements()).toHaveLength(0)

    await getFlagButton().click()

    expect(page.getByRole('option').elements()).toHaveLength(ISO_CODES.length)
    await expect
      .element(getOption('FR'))
      .toHaveAttribute('aria-selected', 'true')
  })

  it('should list only the accepted countries, preferred first', async () => {
    await render(
      <ControlledTelInput
        continents={['EU']}
        excludedCountries={['BE']}
        preferredCountries={['FR', 'BE']}
      />
    )
    await getFlagButton().click()
    const names = getOptionNames()

    expect(names[0]).toBe('France')
    expect(names[1]).toBe('Åland Islands')
    expect(names).not.toContain('Belgium')
    expect(names).not.toContain('Venezuela')
  })

  it('should translate the countries', async () => {
    await render(
      <ControlledTelInput langOfCountryName="fr" onlyCountries={['BE']} />
    )
    await getFlagButton().click()

    expect(getOptionNames()).toStrictEqual(['Belgique'])
  })

  it('should find a country, then select it with the keyboard', async () => {
    const handleChange = vi.fn<NonNullable<MuiTelInputProps['onChange']>>()
    await render(
      <ControlledTelInput
        value="+33 6 26"
        focusOnSelectCountry
        onChange={handleChange}
      />
    )
    await getFlagButton().click()

    await expect.element(getSearchField()).toHaveFocus()

    await userEvent.keyboard('+32{Enter}')

    expect(handleChange).toHaveBeenCalledWith(
      expect.stringMatching(/^\+32 /u),
      expect.objectContaining({ countryCode: 'BE', reason: 'country' })
    )
    await expect.element(getInput()).toHaveFocus()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('should say that no country matches', async () => {
    await render(<ControlledTelInput noOptionsText="Aucun pays" />)
    await getFlagButton().click()
    await userEvent.keyboard('zzz')

    await expect
      .element(page.getByRole('status'))
      .toHaveTextContent('Aucun pays')
  })

  it('should drive the list with the arrows when the search is disabled', async () => {
    await render(
      <ControlledTelInput disableSearch onlyCountries={['FR', 'BE']} />
    )
    await getFlagButton().click()
    await userEvent.keyboard('f{ArrowDown}{Enter}')

    await expect.element(getInput()).toHaveValue('+33')
  })

  it('should not call onChange for the country already selected', async () => {
    const handleChange = vi.fn<NonNullable<MuiTelInputProps['onChange']>>()
    await render(
      <ControlledTelInput defaultCountry="BE" onChange={handleChange} />
    )
    await selectCountry('BE')

    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('should give the focus back to the button after Escape', async () => {
    const handleClose = vi.fn(() => {})
    await render(<ControlledTelInput PopoverProps={{ onClose: handleClose }} />)
    await getFlagButton().click()
    await userEvent.keyboard('{Escape}')

    expect(handleClose).toHaveBeenCalledTimes(1)
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await expect.element(getFlagButton()).toHaveFocus()
  })

  it('should open under the input, over the helper text', async () => {
    await render(<ControlledTelInput helperText="Helper" />)
    await getFlagButton().click()
    const picker = page.getByRole('dialog').element()
    const input = getInput().element()
    const helper = page.getByText('Helper').element()

    await expect
      .poll(() => {
        return picker.getBoundingClientRect().top
      })
      .toBeGreaterThanOrEqual(input.getBoundingClientRect().bottom)
    expect(picker.getBoundingClientRect().top).toBeLessThanOrEqual(
      helper.getBoundingClientRect().top
    )
  })

  it('should open under the flag from right to left', async () => {
    document.dir = 'rtl'
    await render(
      <ThemeProvider theme={createTheme({ direction: 'rtl' })}>
        <ControlledTelInput fullWidth />
      </ThemeProvider>
    )
    const flag = getFlagButton().element().getBoundingClientRect()
    await getFlagButton().click()
    const picker = page.getByRole('dialog').element().getBoundingClientRect()
    document.dir = 'ltr'

    expect(picker.right).toBeGreaterThanOrEqual(flag.left)
  })

  it('should show the flags and the icon of the consumer', async () => {
    await render(
      <ControlledTelInput
        defaultCountry="FR"
        dropdownIcon={<span>▾</span>}
        getFlagElement={(isoCode, { countryName, isSelected }) => {
          return (
            <span>{`${isoCode} ${countryName} ${String(isSelected)}`}</span>
          )
        }}
      />
    )

    await expect.element(getFlagButton()).toHaveTextContent('FR France true▾')
  })
})
