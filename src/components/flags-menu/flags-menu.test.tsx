import React from 'react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { ISO_CODES, type MuiTelInputCountry } from '@shared/constants/countries'
import { getDefaultFlagElement } from '@shared/helpers/flag'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FlagsMenu } from './flags-menu'

function getAnchorEl() {
  return screen.getByText('My textfield')
}

describe('components/FlagsMenu', () => {
  beforeAll(() => {
    document.body.innerHTML = `<div>My textfield</div>`
  })

  it('should displayed when anchorEl is valid', () => {
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        isoCode="FR"
        getFlagElement={getDefaultFlagElement}
        onSelectCountry={() => {}}
      />
    )

    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('should render correctly', () => {
    render(
      <FlagsMenu
        isoCode="FR"
        getFlagElement={getDefaultFlagElement}
        excludedCountries={['FR']}
        onSelectCountry={() => {}}
      />
    )

    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('should list all countries without filters props', () => {
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        getFlagElement={getDefaultFlagElement}
        isoCode="FR"
        onSelectCountry={() => {}}
      />
    )

    expect(screen.getAllByRole('option')).toHaveLength(ISO_CODES.length)
  })

  it('should fire onSelectCountry', async () => {
    const user = userEvent.setup()
    const callback = vi.fn<(country: MuiTelInputCountry) => void>()
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        getFlagElement={getDefaultFlagElement}
        isoCode="FR"
        onSelectCountry={callback}
      />
    )
    await user.click(screen.getByText('France'))

    expect(callback).toHaveBeenCalledTimes(1)
    expect(callback).toHaveBeenLastCalledWith('FR')
  })

  it('should list onlyCountries', () => {
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        getFlagElement={getDefaultFlagElement}
        onlyCountries={['FR']}
        isoCode="FR"
        onSelectCountry={() => {}}
      />
    )
    const options = screen.getAllByRole('option')

    expect(options).toHaveLength(1)
    expect(options[0]).toHaveAttribute('id', 'country-FR')
  })

  it('should exclude countries', () => {
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        getFlagElement={getDefaultFlagElement}
        excludedCountries={['FR']}
        isoCode="FR"
        onSelectCountry={() => {}}
      />
    )

    expect(screen.queryByText('France')).toBeNull()
  })

  it('should display EU countries except FR', () => {
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        excludedCountries={['FR']}
        getFlagElement={getDefaultFlagElement}
        continents={['EU']}
        isoCode="FR"
        onSelectCountry={() => {}}
      />
    )

    expect(screen.queryByText('France')).toBeNull()
    expect(screen.queryByText('Venezuela')).toBeNull()
    expect(screen.getByText('Belgium')).toBeInTheDocument()
  })

  it('should display onlyCountries and not continents', () => {
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        onlyCountries={['VE']}
        getFlagElement={getDefaultFlagElement}
        continents={['EU']}
        isoCode="FR"
        onSelectCountry={() => {}}
      />
    )

    expect(screen.getByText('Venezuela')).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(1)
  })

  it('should highlight preferred countries and in good order', () => {
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        preferredCountries={['FR', 'BE', 'VE']}
        getFlagElement={getDefaultFlagElement}
        isoCode="FR"
        onSelectCountry={() => {}}
      />
    )
    const options = screen.getAllByRole('option')

    expect(options[0]).toHaveTextContent('France')
    expect(options[1]).toHaveTextContent('Belgium')
    expect(options[2]).toHaveTextContent('Venezuela')
  })

  it('should highlight preferred countries not excluded', () => {
    render(
      <FlagsMenu
        anchorEl={getAnchorEl()}
        preferredCountries={['FR', 'BE', 'VE']}
        getFlagElement={getDefaultFlagElement}
        excludedCountries={['FR']}
        isoCode="FR"
        onSelectCountry={() => {}}
      />
    )
    const options = screen.getAllByRole('option')

    expect(options[0]).toHaveTextContent('Belgium')
    expect(options[1]).toHaveTextContent('Venezuela')
  })
})
