import React from 'react'
import { getCountryCallingCode } from 'libphonenumber-js'
import { CountryOption } from '@components/country-option/country-option'
import useAutocomplete from '@mui/material/useAutocomplete'
import { useForkRef } from '@mui/material/utils'
import { searchFieldClass } from '@shared/constants/classes'
import { ISO_CODES, type MuiTelInputCountry } from '@shared/constants/countries'
import { filterCountries } from '@shared/helpers/country'
import {
  type CountryOption as Country,
  searchCountries
} from '@shared/helpers/search'
import type {
  GetFlagElement,
  MuiTelInputProps
} from '@shared/types/mui-tel-input'
import { Container, List, NoOptions, SearchField } from './country-list.styled'

export type CountryListProps = Pick<
  MuiTelInputProps,
  | 'continents'
  | 'disableSearch'
  | 'excludedCountries'
  | 'noOptionsText'
  | 'onlyCountries'
  | 'preferredCountries'
  | 'SearchFieldProps'
> & {
  isoCode: MuiTelInputCountry | null
  displayNames: Intl.DisplayNames
  onSelectCountry: (isoCode: MuiTelInputCountry) => void
  onClose: () => void
  onEscape: (event: React.SyntheticEvent) => void
  getFlagElement: GetFlagElement
}

export const CountryList = ({
  isoCode,
  displayNames,
  onSelectCountry,
  onClose,
  onEscape,
  getFlagElement,
  onlyCountries,
  excludedCountries,
  continents,
  preferredCountries,
  disableSearch = false,
  noOptionsText = 'No country found',
  SearchFieldProps
}: CountryListProps) => {
  const [search, setSearch] = React.useState('')

  const countries = React.useMemo(() => {
    return filterCountries(ISO_CODES, displayNames, {
      onlyCountries,
      excludedCountries,
      continents,
      preferredCountries
    }).map((optionIsoCode): Country => {
      return {
        isoCode: optionIsoCode,
        name: displayNames.of(optionIsoCode) ?? optionIsoCode,
        callingCode: getCountryCallingCode(optionIsoCode)
      }
    })
  }, [
    displayNames,
    onlyCountries,
    excludedCountries,
    continents,
    preferredCountries
  ])
  const selectedCountry =
    countries.find((country) => {
      return country.isoCode === isoCode
    }) ?? null

  const {
    getRootProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions
  } = useAutocomplete<Country>({
    open: true,
    options: countries,
    value: selectedCountry,
    inputValue: search,
    autoHighlight: true,
    getOptionLabel: ({ name }) => {
      return name
    },
    getOptionKey: (country) => {
      return country.isoCode
    },
    filterOptions: (options) => {
      return searchCountries(options, search)
    },
    onInputChange: (_event, newSearch, reason) => {
      if (reason === 'input') {
        setSearch(newSearch)
      }
    },
    onChange: (_event, country) => {
      if (country) {
        onSelectCountry(country.isoCode)
      }
    },
    onClose: (event, reason) => {
      if (reason === 'escape') {
        onEscape(event)
      } else if (reason === 'selectOption') {
        onClose()
      }
    }
  })
  const { ref: autocompleteInputRef, ...restInputProps } = getInputProps()
  const { 'aria-labelledby': _, ...listboxProps } = getListboxProps()
  const searchInputRef = React.useRef<HTMLInputElement>(null)
  const handleInputRef = useForkRef(
    autocompleteInputRef,
    searchInputRef,
    SearchFieldProps?.inputRef
  )

  React.useLayoutEffect(() => {
    searchInputRef.current?.focus()
  }, [])

  return (
    <Container {...getRootProps()}>
      <SearchField
        placeholder="Search a country"
        type="search"
        fullWidth
        {...SearchFieldProps}
        data-hidden={disableSearch}
        readOnly={disableSearch}
        className={`${searchFieldClass} ${SearchFieldProps?.className || ''}`}
        inputRef={handleInputRef}
        inputProps={{
          'aria-label': SearchFieldProps?.placeholder ?? 'Search a country',
          ...SearchFieldProps?.inputProps,
          ...restInputProps
        }}
      />
      <List {...listboxProps} aria-label="Countries">
        {groupedOptions.map((country, index) => {
          const { key, ...optionProps } = getOptionProps({
            option: country,
            index
          })

          return (
            <CountryOption
              key={key}
              {...optionProps}
              country={country}
              getFlagElement={getFlagElement}
            />
          )
        })}
      </List>
      <NoOptions>
        {groupedOptions.length === 0 ? noOptionsText : null}
      </NoOptions>
    </Container>
  )
}
