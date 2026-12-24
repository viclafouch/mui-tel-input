import React from 'react'
import { describe, expect, it } from 'vitest'
import { getDefaultFlagElement, getDefaultImgProps } from '@shared/helpers/flag'
import { render, screen } from '@testing-library/react'
import { Flag } from './flag'

describe('components/Flag', () => {
  it('should render correctly', () => {
    render(
      <Flag isoCode="FR">
        {getDefaultFlagElement('FR', {
          countryName: 'France',
          isSelected: true,
          imgProps: getDefaultImgProps({ isoCode: 'FR', countryName: 'France' })
        })}
      </Flag>
    )

    expect(screen.getByRole('presentation')).toHaveAttribute(
      'src',
      'https://flagcdn.com/w40/fr.webp'
    )
  })

  it('should render children', () => {
    const { container } = render(<Flag isoCode="FR">test</Flag>)

    expect(container).toHaveTextContent('test')
  })
})
