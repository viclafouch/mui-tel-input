import React from 'react'
import { CountryFlag } from '@components/country-flag/country-flag'
import { telInputClasses } from '@shared/constants/classes'
import type { CountryOption as Country } from '@shared/helpers/search'
import { joinClassNames } from '@shared/helpers/slots'
import type { MuiTelInputOwnerState } from '@shared/types/mui-tel-input'

type CountryOptionProps = React.ComponentProps<'li'> & {
  ownerState: MuiTelInputOwnerState
  country: Country
}

export const CountryOption = ({
  ownerState,
  country: { isoCode, name, callingCode },
  ...restOptionProps
}: CountryOptionProps) => {
  const { classes } = ownerState

  return (
    <li
      {...restOptionProps}
      className={joinClassNames(telInputClasses.option, classes?.option)}
    >
      <CountryFlag
        ownerState={ownerState}
        countryCode={isoCode}
        countryName={name}
        isSelected={isoCode === ownerState.countryCode}
      />
      <span
        className={joinClassNames(
          telInputClasses.optionName,
          classes?.optionName
        )}
      >
        {name}
      </span>
      <span
        className={joinClassNames(
          telInputClasses.optionCallingCode,
          classes?.optionCallingCode
        )}
      >
        +{callingCode}
      </span>
    </li>
  )
}
