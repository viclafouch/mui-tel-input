import React from 'react'
import unknownFlag from '@assets/unknown-flag.png'
import { flagImgClass } from '@shared/constants/classes'
import { FLAGS_SVG } from '@shared/constants/flags'
import type {
  GetFlagElement,
  MuiTelInputCountry
} from '@shared/types/mui-tel-input'

const FLAGPEDIA_IMAGES_URL = 'https://flagcdn.com/w40'

type GetDefaultImgPropsParams = {
  isoCode: MuiTelInputCountry
  countryName: string
}

const getDefaultImageSrc = (isoCode: MuiTelInputCountry) => {
  if (isoCode === 'TA' || isoCode === 'AC') {
    return {
      TA: FLAGS_SVG.TA,
      AC: FLAGS_SVG.AC
    }[isoCode]
  }

  return `${FLAGPEDIA_IMAGES_URL}/${isoCode.toLowerCase()}.webp`
}

export const getDefaultImgProps = ({ isoCode }: GetDefaultImgPropsParams) => {
  return {
    src: getDefaultImageSrc(isoCode),
    loading: 'lazy',
    width: 26,
    alt: '',
    className: flagImgClass
  } satisfies React.ComponentPropsWithoutRef<'img'>
}

export const getDefaultFlagElement: GetFlagElement = (
  isoCode,
  { countryName }
) => {
  // oxlint-disable-next-line jsx-a11y/alt-text -- the alt comes from getDefaultImgProps
  return <img {...getDefaultImgProps({ isoCode, countryName })} />
}

export const defaultUnknownFlagElement = (
  <img
    src={unknownFlag}
    loading="lazy"
    width={26}
    alt=""
    className={flagImgClass}
  />
)
