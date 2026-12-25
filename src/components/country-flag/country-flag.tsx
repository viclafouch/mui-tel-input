import React from 'react'
import { telInputClasses } from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { getFlagUrl } from '@shared/helpers/flag'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type {
  MuiTelInputFlagProps,
  MuiTelInputOwnerState
} from '@shared/types/mui-tel-input'

type FlagImageProps = MuiTelInputFlagProps

const FlagImage = ({
  countryCode: _countryCode,
  countryName: _countryName,
  isSelected: _isSelected,
  ownerState: _ownerState,
  alt = '',
  ...restImageProps
}: FlagImageProps) => {
  return <img loading="lazy" width={26} {...restImageProps} alt={alt} />
}

type CountryFlagProps = {
  ownerState: MuiTelInputOwnerState
  countryCode: MuiTelInputCountry | null
  countryName: string
  isSelected: boolean
}

export const CountryFlag = ({
  ownerState,
  countryCode,
  countryName,
  isSelected
}: CountryFlagProps) => {
  const { classes, slots, slotProps } = ownerState
  const FlagSlot = slots?.flag ?? FlagImage
  const flagOwnerState = {
    ...ownerState,
    countryCode,
    countryName,
    isSelected
  }
  const flagProps = resolveSlotProps(slotProps?.flag, flagOwnerState)

  return (
    <FlagSlot
      src={getFlagUrl(countryCode)}
      {...flagProps}
      ownerState={flagOwnerState}
      countryCode={countryCode}
      countryName={countryName}
      isSelected={isSelected}
      className={joinClassNames(
        telInputClasses.flag,
        classes?.flag,
        flagProps?.className
      )}
    />
  )
}
