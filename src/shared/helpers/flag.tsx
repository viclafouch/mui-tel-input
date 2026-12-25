import React from 'react'
import { flagImgClass } from '@shared/constants/classes'
import { FLAGS_SVG, UNKNOWN_FLAG_SVG } from '@shared/constants/flags'
import type {
  GetFlagElement,
  MuiTelInputCountry
} from '@shared/types/mui-tel-input'

const FLAGPEDIA_IMAGES_URL = 'https://flagcdn.com/w40'

function getDefaultImageSrc(isoCode: MuiTelInputCountry): string {
  return isoCode === 'TA' || isoCode === 'AC'
    ? FLAGS_SVG[isoCode]
    : `${FLAGPEDIA_IMAGES_URL}/${isoCode.toLowerCase()}.webp`
}

export function getImgProps(isoCode: MuiTelInputCountry | null) {
  return {
    src: isoCode ? getDefaultImageSrc(isoCode) : UNKNOWN_FLAG_SVG,
    loading: 'lazy',
    width: 26,
    alt: '',
    className: flagImgClass
  } satisfies React.ComponentPropsWithoutRef<'img'>
}

export const getDefaultFlagElement: GetFlagElement = (_, { imgProps }) => {
  return <img {...imgProps} alt={imgProps.alt ?? ''} />
}

export const defaultUnknownFlagElement = <img {...getImgProps(null)} alt="" />
