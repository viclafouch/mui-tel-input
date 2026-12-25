import React from 'react'
import { Flag } from '@components/flag/flag'
import {
  callingCodeClass,
  listItemIconFlagClass,
  listItemTextCountryClass,
  menuItemClass
} from '@shared/constants/classes'
import type { CountryOption as Country } from '@shared/helpers/search'
import type { GetFlagElement } from '@shared/types/mui-tel-input'

type CountryOptionProps = React.ComponentProps<'li'> & {
  country: Country
  getFlagElement: GetFlagElement
}

export const CountryOption = ({
  country: { isoCode, name, callingCode },
  getFlagElement,
  ...restOptionProps
}: CountryOptionProps) => {
  return (
    <li
      {...restOptionProps}
      data-testid={`option-${isoCode}`}
      className={menuItemClass}
    >
      <span className={listItemIconFlagClass}>
        <Flag
          isoCode={isoCode}
          countryName={name}
          isSelected={false}
          getFlagElement={getFlagElement}
        />
      </span>
      <span className={listItemTextCountryClass}>{name}</span>
      <span className={callingCodeClass}>+{callingCode}</span>
    </li>
  )
}
