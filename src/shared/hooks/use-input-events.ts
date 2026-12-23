import React from 'react'
import type { TextFieldProps } from '@mui/material'
import { putCursorAtEndOfInput } from '@shared/helpers/dom'

type UseInputEventsParams = Pick<
  TextFieldProps,
  'onDoubleClick' | 'onCopy' | 'onFocus'
>

export function useInputEvents({
  onDoubleClick,
  onCopy,
  onFocus
}: UseInputEventsParams) {
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  const handleDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    inputRef.current?.setSelectionRange(0, inputRef.current.value.length)
    onDoubleClick?.(event)
  }

  const handleCopy = (event: React.ClipboardEvent<HTMLInputElement>) => {
    if (onCopy) {
      onCopy(event)

      return
    }

    const currentSelection = window.getSelection()

    if (currentSelection) {
      const valueWithoutSpaces = currentSelection.toString().replaceAll(' ', '')
      event.clipboardData.setData('text/plain', valueWithoutSpaces)
      event.preventDefault()
    }
  }

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    if (inputRef.current) {
      putCursorAtEndOfInput(inputRef.current)
    }

    onFocus?.(event)
  }

  return {
    inputRef,
    handleDoubleClick,
    handleCopy,
    handleFocus
  }
}
