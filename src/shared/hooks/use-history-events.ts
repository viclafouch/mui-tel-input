import React from 'react'
import { useEventCallback } from '@mui/material/utils'

type HistoryAction = 'undo' | 'redo'

function getActionOfShortcut(event: KeyboardEvent): HistoryAction | null {
  const isShortcut = (event.ctrlKey || event.metaKey) && !event.altKey
  const key = event.key.toLowerCase()

  if (isShortcut && key === 'z') {
    return event.shiftKey ? 'redo' : 'undo'
  }

  return isShortcut && key === 'y' && event.ctrlKey ? 'redo' : null
}

function getActionOfInputType(inputType: string): HistoryAction | null {
  if (inputType === 'historyUndo') {
    return 'undo'
  }

  return inputType === 'historyRedo' ? 'redo' : null
}

type UseHistoryEventsParams = {
  inputRef: React.RefObject<HTMLInputElement | null>
  onAction: (action: HistoryAction) => void
}

export function useHistoryEvents({
  inputRef,
  onAction
}: UseHistoryEventsParams) {
  const handleEvent = useEventCallback((event: InputEvent | KeyboardEvent) => {
    if (inputRef.current?.readOnly) {
      return
    }

    const action =
      event instanceof KeyboardEvent
        ? getActionOfShortcut(event)
        : getActionOfInputType(event.inputType)

    if (action) {
      event.preventDefault()
      onAction(action)
    }
  })

  React.useEffect(() => {
    const input = inputRef.current
    input?.addEventListener('beforeinput', handleEvent)
    input?.addEventListener('keydown', handleEvent)

    return () => {
      input?.removeEventListener('beforeinput', handleEvent)
      input?.removeEventListener('keydown', handleEvent)
    }
  }, [inputRef, handleEvent])
}
