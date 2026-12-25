import React from 'react'
import { type Caret, getCaretPosition } from '@shared/helpers/caret'

export function useCaret(inputRef: React.RefObject<HTMLInputElement | null>) {
  const nextCaretRef = React.useRef<Caret | null>(null)

  React.useLayoutEffect(() => {
    const input = inputRef.current

    if (nextCaretRef.current && input?.matches(':focus')) {
      const position = getCaretPosition(
        input?.value ?? '',
        nextCaretRef.current
      )
      input?.setSelectionRange(position, position)
    }

    nextCaretRef.current = null
  })

  return (caret: Caret) => {
    nextCaretRef.current = caret
  }
}
