import type React from 'react'

export function copyWithoutSpaces(
  event: React.ClipboardEvent<HTMLInputElement>
) {
  const { value, selectionStart, selectionEnd } = event.currentTarget
  const selectedText = value.slice(selectionStart ?? 0, selectionEnd ?? 0)

  if (!event.defaultPrevented && selectedText !== '') {
    event.clipboardData.setData('text/plain', selectedText.replaceAll(' ', ''))
    event.preventDefault()
  }
}
