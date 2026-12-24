import React from 'react'
import { describe, expect, it } from 'vitest'
import { putCursorAtEndOfInput } from '@shared/helpers/dom'
import { render, screen } from '@testing-library/react'

describe('helpers/dom', () => {
  describe('putCursorAtEndOfInput', () => {
    it('should have the correct selectionStart', () => {
      const text = 'Hello'
      render(<input aria-label="Greeting" defaultValue={text} />)
      const element: HTMLInputElement = screen.getByRole('textbox')
      element.focus()
      element.setSelectionRange(0, 0)
      putCursorAtEndOfInput(element)

      expect(element.selectionStart).toBe(text.length)
    })
  })
})
