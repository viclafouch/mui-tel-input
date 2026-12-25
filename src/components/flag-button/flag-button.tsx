import React from 'react'
import { CountryFlag } from '@components/country-flag/country-flag'
import { telInputClasses } from '@shared/constants/classes'
import { getCallingCodeWithPlus } from '@shared/helpers/country'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiTelInputOwnerState } from '@shared/types/mui-tel-input'
import { CallingCode, DropdownIcon, FlagIconButton } from './flag-button.styled'

type FlagButtonProps = {
  ownerState: MuiTelInputOwnerState
  displayNames: Intl.DisplayNames
  pickerId: string
  onOpen: (button: HTMLButtonElement) => void
}

export const FlagButton = ({
  ownerState,
  displayNames,
  pickerId,
  onOpen
}: FlagButtonProps) => {
  const {
    countryCode,
    isOpen,
    disabled,
    disableDropdown,
    forceCallingCode,
    classes,
    slots,
    slotProps
  } = ownerState
  const flagButtonProps = resolveSlotProps(slotProps?.flagButton, ownerState)
  const DropdownIconSlot = slots?.dropdownIcon
  const countryName = countryCode
    ? (displayNames.of(countryCode) ?? countryCode)
    : ''
  const className = joinClassNames(
    telInputClasses.flagButton,
    classes?.flagButton,
    flagButtonProps?.className
  )
  const flag = (
    <CountryFlag
      ownerState={ownerState}
      countryCode={countryCode}
      countryName={countryName}
      isSelected
    />
  )

  return (
    <>
      {disableDropdown ? (
        <FlagIconButton
          {...flagButtonProps}
          component="span"
          role="presentation"
          tabIndex={-1}
          disableRipple
          onClick={undefined}
          ownerState={ownerState}
          className={className}
        >
          {flag}
        </FlagIconButton>
      ) : (
        <FlagIconButton
          aria-label={
            countryName
              ? `Select a country, ${countryName} selected`
              : 'Select a country'
          }
          aria-haspopup="dialog"
          aria-controls={isOpen ? pickerId : undefined}
          aria-expanded={isOpen}
          {...flagButtonProps}
          ownerState={ownerState}
          disabled={disabled || flagButtonProps?.disabled}
          className={className}
          onClick={(event) => {
            flagButtonProps?.onClick?.(event)
            onOpen(event.currentTarget)
          }}
        >
          {flag}
          {DropdownIconSlot ? (
            <DropdownIcon
              className={joinClassNames(
                telInputClasses.dropdownIcon,
                classes?.dropdownIcon
              )}
            >
              <DropdownIconSlot fontSize="small" />
            </DropdownIcon>
          ) : null}
        </FlagIconButton>
      )}
      {forceCallingCode && countryCode ? (
        <CallingCode
          ownerState={ownerState}
          className={joinClassNames(
            telInputClasses.callingCode,
            classes?.callingCode
          )}
        >
          {getCallingCodeWithPlus(countryCode)}
        </CallingCode>
      ) : null}
    </>
  )
}
