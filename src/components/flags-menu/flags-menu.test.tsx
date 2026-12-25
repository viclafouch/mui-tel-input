import React from 'react'
import { beforeAll, describe, expect, it } from 'vitest'
import { ISO_CODES } from '@shared/constants/countries'
import { getDefaultFlagElement } from '@shared/helpers/flag'
import { render, screen } from '@testing-library/react'
import { FlagsMenu } from './flags-menu'

function getAnchorEl() {
  return screen.getByText('My textfield')
}

describe('components/FlagsMenu', () => {
  beforeAll(() => {
    document.body.innerHTML = `<div>My textfield</div>`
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
