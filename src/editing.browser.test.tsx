import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import type { MuiTelInputProps } from './index'
import {
  ControlledTelInput,
  UnformattedTelInput
} from './test/controlled-tel-input'
import {
  getCaretContext,
  getFlagButton,
  getInput,
  getInputElement,
  moveCaret,
  pasteText,
  selectCountry,
  typeText
} from './test/utils'

const UNDO = '{ControlOrMeta>}z{/ControlOrMeta}'
const REDO = '{ControlOrMeta>}{Shift>}z{/Shift}{/ControlOrMeta}'

type EditCase = {
  value: string
  start: string
  keys: string
  end: string
  props?: MuiTelInputProps
}

const EDIT_CASES: EditCase[] = [
  {
    value: '+1 650 555 5555',
    start: '+1 650| 555 5555',
    keys: '{Backspace}{Backspace}{Backspace}415',
    end: '+1 415| 555 5555'
  },
  {
    value: '+33 6 26 92 26 31',
    start: '+33 6 2|6 92 26 31',
    keys: '9',
    end: '+33 629|6922631'
  },
  {
    value: '+33 6 26 92 26 31',
    start: '+33 6 |26 92 26 31',
    keys: '{Backspace}',
    end: '+33 6| 26 92 26 31'
  },
  {
    value: '+33 6 26 92 26 31',
    start: '+33 6| 26 92 26 31',
    keys: '{Delete}{Delete}',
    end: '+33 6 |69 22 63 1'
  },
  {
    value: '+33 6 26 92 26 31',
    start: '+33| 6 26 92 26 31',
    keys: '{Backspace}2',
    end: '+32| 626922631'
  },
  {
    value: '+33 6 26 92 26 31',
    start: '6 2|6 92 26 31',
    keys: '9',
    end: '629|6922631',
    props: { forceCallingCode: true, defaultCountry: 'FR' }
  },
  {
    value: '+33 6 26 92 26 31',
    start: '+33 6 26| 92 26 31',
    keys: 'a#',
    end: '+33 6 26| 92 26 31'
  },
  {
    value: '+33 6 26',
    start: '+33 6 26|',
    keys: '9+',
    end: '+33 6 26 9|'
  }
]

describe('components/MuiTelInput caret', () => {
  it.each(EDIT_CASES)(
    'should edit $start with $keys into $end',
    async ({ value, start, keys, end, props }) => {
      await render(<ControlledTelInput {...props} value={value} />)

      moveCaret(start.indexOf('|'))

      expect(getCaretContext()).toBe(start)

      await userEvent.keyboard(keys)

      expect(getCaretContext()).toBe(end)
    }
  )
})

describe('components/MuiTelInput clipboard', () => {
  it('should copy the selection without its spaces, then run the handler of the consumer', async () => {
    const handleCopy = vi.fn(() => {})
    await render(
      <ControlledTelInput
        value="+33626922631"
        slotProps={{
          htmlInput: () => {
            return { onCopy: handleCopy }
          }
        }}
      />
    )
    await getInput().dblClick()
    await userEvent.copy()
    await page.getByLabelText('Outside').click()
    await userEvent.paste()

    await expect
      .element(page.getByLabelText('Outside'))
      .toHaveValue('+33626922631')
    expect(handleCopy).toHaveBeenCalledTimes(1)
  })

  it('should replace the calling code by the pasted number', async () => {
    await render(<ControlledTelInput defaultCountry="FR" />)
    moveCaret('+33'.length)
    await pasteText('+32 87 32')

    expect(getCaretContext()).toBe('+32 87 32|')
  })

  it('should replace the number when the paste comes before it', async () => {
    await render(<ControlledTelInput defaultCountry="FR" />)
    moveCaret(0)
    await pasteText('+3287')

    expect(getCaretContext()).toBe('+32 87|')
  })

  it('should replace the national number with forceCallingCode', async () => {
    await render(
      <ControlledTelInput
        defaultCountry="FR"
        forceCallingCode
        value="+33 6 26"
      />
    )
    moveCaret('6 26'.length)
    await pasteText('+358 40 123456')

    expect(getCaretContext()).toBe('40 123456|')
    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/Finland selected$/u)
  })

  it('should put the caret at the end of a number pasted in the middle', async () => {
    await render(<ControlledTelInput value="+33 6 26 92 26 31" />)
    moveCaret('+33 6 26'.length)
    await pasteText('+32 87 32')

    expect(getCaretContext()).toBe('+32 87 32|')
  })

  it('should replace the number by one that a keyboard inserts at once', async () => {
    await render(<ControlledTelInput defaultCountry="FR" />)
    const input = getInputElement()
    const { length } = input.value
    input.focus()
    input.setRangeText('+3287', length, length, 'end')
    input.dispatchEvent(
      new InputEvent('input', {
        bubbles: true,
        inputType: 'insertText',
        data: '+3287'
      })
    )

    await expect.element(getInput()).toHaveValue('+32 87')
  })

  it('should let the consumer copy something else', async () => {
    await render(
      <ControlledTelInput
        value="+33 6 26"
        onCopy={(event) => {
          event.clipboardData.setData('text/plain', 'other')
          event.preventDefault()
        }}
      />
    )
    await getInput().dblClick()
    await userEvent.copy()
    await page.getByLabelText('Outside').click()
    await userEvent.paste()

    await expect.element(page.getByLabelText('Outside')).toHaveValue('other')
  })

  it('should insert digits pasted without a plus', async () => {
    await render(<ControlledTelInput value="+33 6 26" />)
    moveCaret('+33 6'.length)
    await pasteText('99')

    expect(getCaretContext()).toBe('+33 6 99| 26')
  })
})

describe('components/MuiTelInput history', () => {
  it('should undo and redo a paste that follows a deletion', async () => {
    await render(<ControlledTelInput />)
    await pasteText('+33612345678')
    await userEvent.keyboard('{ControlOrMeta>}a{/ControlOrMeta}{Backspace}')
    await pasteText('+33612345678')
    await userEvent.keyboard(UNDO)

    await expect.element(getInput()).toHaveValue('')

    await userEvent.keyboard(UNDO)

    await expect.element(getInput()).toHaveValue('+33 6 12 34 56 78')

    await userEvent.keyboard(REDO)

    await expect.element(getInput()).toHaveValue('')
  })

  it('should call onChange with the restored value', async () => {
    const handleChange = vi.fn<NonNullable<MuiTelInputProps['onChange']>>()
    await render(
      <ControlledTelInput defaultCountry="FR" onChange={handleChange} />
    )
    await typeText('6')
    await userEvent.keyboard(UNDO)

    expect(handleChange).toHaveBeenLastCalledWith(
      '+33',
      expect.objectContaining({ countryCode: 'FR', reason: 'input' })
    )

    handleChange.mockClear()
    await userEvent.keyboard(UNDO)

    expect(handleChange).not.toHaveBeenCalled()
  })

  it('should work when the parent stores the number without its format', async () => {
    await render(<UnformattedTelInput />)
    await typeText('+33626')
    await userEvent.keyboard(UNDO)

    await expect.element(getInput()).toHaveValue('+33 6 2')
  })

  it('should keep the extension when the number is undone', async () => {
    await render(<ControlledTelInput withExtension defaultCountry="US" />)
    await typeText('21')
    const extension = page.getByRole('textbox', { name: 'Extension' })
    await extension.fill('42')
    await getInput().click()
    await userEvent.keyboard(UNDO)

    await expect.element(getInput()).toHaveValue('+1 2')
    await expect.element(extension).toHaveValue('42')
  })

  it('should undo a country that shares its calling code', async () => {
    await render(<ControlledTelInput defaultCountry="US" />)
    await selectCountry('CA')
    await getInput().click()
    await userEvent.keyboard(UNDO)

    await expect
      .element(getFlagButton())
      .toHaveAccessibleName(/United States selected$/u)
  })

  it('should forget the undone values after a new input', async () => {
    await render(<ControlledTelInput defaultCountry="FR" />)
    await typeText('6')
    await userEvent.keyboard(`${UNDO}7${REDO}`)

    await expect.element(getInput()).toHaveValue('+33 7')
  })
})
