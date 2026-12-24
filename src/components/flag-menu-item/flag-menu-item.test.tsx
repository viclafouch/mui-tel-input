import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import MenuList from '@mui/material/MenuList'
import { getDefaultFlagElement } from '@shared/helpers/flag'
import { getFlagIn } from '@shared/test-utils'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoizedFlagMenuItem } from './flag-menu-item'

describe('components/FlagMenuItem', () => {
  it('should have aria-expanded to true', async () => {
    const user = userEvent.setup()
    const callback = vi.fn(() => {})
    const screen = render(
      <MenuList>
        <MemoizedFlagMenuItem
          countryName="France"
          isoCode="FR"
          getFlagElement={getDefaultFlagElement}
          onSelectCountry={callback}
        />
      </MenuList>
    )
    await user.click(screen.getByRole('option'))

    expect(callback).toHaveBeenCalledWith('FR')
  })

  it('should contain the correct text and the flag', () => {
    const callback = vi.fn(() => {})
    const screen = render(
      <MenuList>
        <MemoizedFlagMenuItem
          countryName="France"
          getFlagElement={getDefaultFlagElement}
          isoCode="FR"
          onSelectCountry={callback}
        />
      </MenuList>
    )

    expect(screen.getByRole('option')).toHaveTextContent('+33')
    expect(screen.getByRole('option')).toHaveTextContent('France')
    expect(getFlagIn(screen.getByRole('option'), 'FR')).toBeInTheDocument()
  })

  it('should display the translated country name', () => {
    const callback = vi.fn(() => {})
    const screen = render(
      <MenuList>
        <MemoizedFlagMenuItem
          countryName="Belgium"
          getFlagElement={getDefaultFlagElement}
          isoCode="BE"
          onSelectCountry={callback}
        />
      </MenuList>
    )

    expect(screen.getByRole('option')).toHaveTextContent('Belgium')
  })

  it('should display element flag with correct alt property', () => {
    const callback = vi.fn(() => {})
    const screen = render(
      <MenuList>
        <MemoizedFlagMenuItem
          countryName="Belgium"
          getFlagElement={(isoCode, { countryName }) => {
            return <img src="/" alt={countryName} />
          }}
          isoCode="BE"
          onSelectCountry={callback}
        />
      </MenuList>
    )

    expect(screen.getByRole('img')).toHaveAccessibleName('Belgium')
  })
})
