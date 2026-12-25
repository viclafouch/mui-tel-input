import { page, userEvent } from 'vitest/browser'
import { telInputClasses } from '@shared/constants/classes'
import type { MuiTelInputCountry } from '@shared/constants/countries'
import { getDisplayNames } from '@shared/helpers/intl'

export function getInput() {
  return page.getByRole('textbox', { name: 'Phone', includeHidden: true })
}

export function getInputElement() {
  const element = getInput().element()

  if (!(element instanceof HTMLInputElement)) {
    throw new TypeError('The phone input is not an input')
  }

  return element
}

export function getFlagButton() {
  return page.getByRole('button', { name: /^Select a country/u })
}

export function getSearchField() {
  return page.getByRole('combobox')
}

export function getOption(isoCode: MuiTelInputCountry) {
  const name = getDisplayNames().of(isoCode)

  return page.getByRole('option', { name: new RegExp(`^${name} [+]`, 'u') })
}

export function getOptionNames() {
  return page
    .getByRole('option')
    .elements()
    .map((option) => {
      return option.querySelector(`.${telInputClasses.optionName}`)?.textContent
    })
}

export async function typeText(text: string) {
  await getInput().click()
  await userEvent.keyboard(`{End}${text}`)
}

export async function pasteText(text: string) {
  const outside = page.getByLabelText('Outside')
  const { selectionStart } = getInputElement()
  await outside.fill(text)
  await outside.click()
  await userEvent.keyboard('{ControlOrMeta>}a{/ControlOrMeta}')
  await userEvent.copy()
  await getInput().click()
  getInputElement().setSelectionRange(selectionStart, selectionStart)
  await userEvent.paste()
}

export async function selectCountry(isoCode: MuiTelInputCountry) {
  await getFlagButton().click()
  await getOption(isoCode).click()
}

export function moveCaret(position: number) {
  getInputElement().focus()
  getInputElement().setSelectionRange(position, position)
}

export function getCaretContext() {
  const { value, selectionStart } = getInputElement()
  const position = selectionStart ?? 0

  return `${value.slice(0, position)}|${value.slice(position)}`
}
