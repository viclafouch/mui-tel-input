import React from 'react'
import { flagContainerClass } from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { getImgProps } from '@shared/helpers/flag'
import type { GetFlagElement } from '@shared/types/mui-tel-input'

type FlagProps = {
  isoCode: MuiTelInputCountry
  countryName: string
  isSelected: boolean
  getFlagElement: GetFlagElement
}

export const Flag = ({
  isoCode,
  countryName,
  isSelected,
  getFlagElement
}: FlagProps) => {
  return (
    <span data-testid={isoCode} className={flagContainerClass}>
      {getFlagElement(isoCode, {
        countryName,
        isSelected,
        imgProps: getImgProps(isoCode)
      })}
    </span>
  )
}
