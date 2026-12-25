import React from 'react'
import type { MuiTelInputProps } from '@shared/types/mui-tel-input'

type UseInputEventsParams = Pick<
  MuiTelInputProps,
  'onDoubleClick' | 'onFocus'
> & {
  onBlur: (event: React.FocusEvent<HTMLInputElement>) => void
  inputRef: React.RefObject<HTMLInputElement | null>
}

export function useInputEvents({
  onDoubleClick,
  onFocus,
  onBlur,
  inputRef
}: UseInputEventsParams) {
  const isWindowBlurredRef = React.useRef(false)

  const handleDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === inputRef.current) {
      inputRef.current?.select()
    }

    onDoubleClick?.(event)
  }

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    const { length } = event.target.value

    if (!isWindowBlurredRef.current) {
      event.target.setSelectionRange(length, length)
    }

    isWindowBlurredRef.current = false
    onFocus?.(event)
  }

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    isWindowBlurredRef.current =
      event.target.ownerDocument.activeElement === event.target
    onBlur(event)
  }

  return { handleDoubleClick, handleFocus, handleBlur }
}
