import React from 'react'
import { flagContainerClass } from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { Styled } from './flag.styled'

export type FlagProps = {
  isoCode: MuiTelInputCountry | null
  children: React.ReactNode
}

export const Flag = ({ isoCode, children }: FlagProps) => {
  return (
    <Styled.Flag data-testid={isoCode} className={flagContainerClass}>
      {children}
    </Styled.Flag>
  )
}
