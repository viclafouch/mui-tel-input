import type { MuiTelInputCountry } from '@shared/constants/countries'
import { FLAGS_SVG, UNKNOWN_FLAG_SVG } from '@shared/constants/flags'

const FLAGPEDIA_IMAGES_URL = 'https://flagcdn.com/w40'

export function getFlagUrl(countryCode: MuiTelInputCountry | null): string {
  if (!countryCode) {
    return UNKNOWN_FLAG_SVG
  }

  return countryCode === 'TA' || countryCode === 'AC'
    ? FLAGS_SVG[countryCode]
    : `${FLAGPEDIA_IMAGES_URL}/${countryCode.toLowerCase()}.webp`
}
