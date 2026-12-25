import React from 'react'
import { CountryOption } from '@components/country-option/country-option'
import useAutocomplete from '@mui/material/useAutocomplete'
import { useForkRef } from '@mui/material/utils'
import { telInputClasses } from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import {
  type CountryOption as Country,
  getCountryOptions,
  searchCountries
} from '@shared/helpers/search'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiTelInputOwnerState } from '@shared/types/mui-tel-input'
import { Container, List, NoOptions, SearchField } from './country-list.styled'

type CountryListProps = {
  ownerState: MuiTelInputOwnerState
  displayNames: Intl.DisplayNames
  onSelectCountry: (countryCode: MuiTelInputCountry) => void
  onClose: () => void
  onEscape: (event: React.SyntheticEvent) => void
}

export const CountryList = ({
  ownerState,
  displayNames,
  onSelectCountry,
  onClose,
  onEscape
}: CountryListProps) => {
  const {
    countryCode,
    onlyCountries,
    excludedCountries,
    continents,
    preferredCountries,
    disableSearch,
    noOptionsText = 'No country found',
    classes,
    slotProps
  } = ownerState
  const {
    placeholder = 'Search a country',
    'aria-label': searchLabel = placeholder,
    ...searchFieldProps
  } = resolveSlotProps(slotProps?.searchField, ownerState) ?? {}
  const consumerListboxProps = resolveSlotProps(slotProps?.listbox, ownerState)
  const [search, setSearch] = React.useState('')
  const countries = getCountryOptions(displayNames, {
    onlyCountries,
    excludedCountries,
    continents,
    preferredCountries
  })
  const selectedCountry =
    countries.find((country) => {
      return country.isoCode === countryCode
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
    value: selectedCountry && { ...selectedCountry },
    isOptionEqualToValue: (option, country) => {
      return option.isoCode === country.isoCode
    },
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
    searchFieldProps.inputRef
  )

  React.useLayoutEffect(() => {
    searchInputRef.current?.focus()
  }, [])

  return (
    <Container {...getRootProps()}>
      <SearchField
        placeholder={placeholder}
        type="search"
        fullWidth
        {...searchFieldProps}
        data-hidden={disableSearch}
        readOnly={disableSearch}
        className={joinClassNames(
          telInputClasses.searchField,
          classes?.searchField,
          searchFieldProps.className
        )}
        inputRef={handleInputRef}
        inputProps={{
          'aria-label': searchLabel,
          ...searchFieldProps.inputProps,
          ...restInputProps
        }}
      />
      <List
        aria-label="Countries"
        {...consumerListboxProps}
        {...listboxProps}
        onMouseDown={(event) => {
          consumerListboxProps?.onMouseDown?.(event)
          listboxProps.onMouseDown?.(event)
        }}
        className={joinClassNames(
          telInputClasses.listbox,
          classes?.listbox,
          consumerListboxProps?.className
        )}
      >
        {groupedOptions.map((country, index) => {
          const { key, ...optionProps } = getOptionProps({
            option: country,
            index
          })

          return (
            <CountryOption
              key={key}
              {...optionProps}
              ownerState={ownerState}
              country={country}
            />
          )
        })}
      </List>
      <NoOptions
        className={joinClassNames(
          telInputClasses.noOptions,
          classes?.noOptions
        )}
      >
        {groupedOptions.length === 0 ? noOptionsText : null}
      </NoOptions>
    </Container>
  )
}
