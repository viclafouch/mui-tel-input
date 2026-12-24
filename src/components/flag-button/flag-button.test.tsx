import React from 'react'
import { describe, expect, it } from 'vitest'
import {
  defaultUnknownFlagElement,
  getDefaultFlagElement
} from '@shared/helpers/flag'
import { render } from '@testing-library/react'
import { FlagButton } from './flag-button'

describe('components/FlagButton', () => {
  it('should have aria-expanded to true', () => {
    const screen = render(
      <FlagButton
        getFlagElement={getDefaultFlagElement}
        unknownFlagElement={defaultUnknownFlagElement}
        isFlagsMenuOpened
        isoCode="FR"
      />
    )

    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
  })

  it('should have aria-expanded to false', () => {
    const screen = render(
      <FlagButton
        getFlagElement={getDefaultFlagElement}
        unknownFlagElement={defaultUnknownFlagElement}
        isFlagsMenuOpened={false}
        isoCode="FR"
      />
    )

    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
  })

  it('should be disabled', () => {
    const screen = render(
      <FlagButton
        getFlagElement={getDefaultFlagElement}
        unknownFlagElement={defaultUnknownFlagElement}
        disabled
        isFlagsMenuOpened={false}
        isoCode="FR"
      />
    )

    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('should display unknown flag', () => {
    const screen = render(
      <FlagButton
        getFlagElement={getDefaultFlagElement}
        unknownFlagElement={<img src="/" alt="test" />}
        isFlagsMenuOpened
        isoCode={null}
      />
    )

    expect(screen.getByRole('img')).toHaveAccessibleName('test')
  })

  it('should display element flag', () => {
    const screen = render(
      <FlagButton
        getFlagElement={() => {
          return <img src="/" alt="France" />
        }}
        unknownFlagElement={defaultUnknownFlagElement}
        isFlagsMenuOpened
        isoCode="FR"
      />
    )

    expect(screen.getByRole('img')).toHaveAccessibleName('France')
  })
})
