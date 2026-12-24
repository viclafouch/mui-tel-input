import { expect } from 'vitest'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

export function getInputElement(): HTMLInputElement {
  return screen.getByRole('textbox')
}

export function getButtonElement(): HTMLButtonElement {
  return screen.getByRole('button')
}

export function queryFlagIn(
  container: HTMLElement,
  isoCode: MuiTelInputCountry
) {
  // oxlint-disable-next-line testing-library/no-test-id-queries -- consumers query this published data-testid, and the flag image has an empty alt
  return within(container).queryByTestId(isoCode)
}

export function getCountryOption(isoCode: MuiTelInputCountry) {
  // oxlint-disable-next-line testing-library/no-test-id-queries -- consumers query this published data-testid
  return screen.getByTestId(`option-${isoCode}`)
}

export function queryCountryOption(isoCode: MuiTelInputCountry) {
  // oxlint-disable-next-line testing-library/no-test-id-queries -- consumers query this published data-testid
  return screen.queryByTestId(`option-${isoCode}`)
}

export function expectButtonIsFlagOf(isoCode: MuiTelInputCountry) {
  expect(queryFlagIn(getButtonElement(), isoCode)).toBeInTheDocument()
}

export function expectButtonNotIsFlagOf(isoCode: MuiTelInputCountry) {
  expect(queryFlagIn(getButtonElement(), isoCode)).toBeNull()
}

export function expectButtonContainsCallingCode(callingCode: string) {
  expect(screen.getByText(`+${callingCode}`)).toBeInTheDocument()
}

export async function typeInInputElement(
  value: string
): Promise<{ result: string }> {
  const user = userEvent.setup({ delay: 1 })
  const inputElement = getInputElement()
  await user.type(inputElement, value)

  return { result: inputElement.value }
}

export async function selectCountry(
  isoCode: MuiTelInputCountry
): Promise<void> {
  const user = userEvent.setup()
  await user.click(getButtonElement())
  await user.click(getCountryOption(isoCode))
}

export async function closeFlagsMenu(): Promise<void> {
  const user = userEvent.setup()
  // oxlint-disable-next-line testing-library/no-node-access -- the MUI backdrop has no role and no text
  const backdrop = document.querySelector('.MuiBackdrop-root')

  if (backdrop) {
    await user.click(backdrop)
    await waitFor(() => {
      expect(backdrop).not.toBeInTheDocument()
    })
  }
}
