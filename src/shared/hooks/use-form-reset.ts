import React from 'react'
import { useEventCallback } from '@mui/material/utils'

export function useFormReset(
  elementRef: React.RefObject<HTMLElement | null>,
  onReset: () => void
) {
  const handleReset = useEventCallback(onReset)

  React.useEffect(() => {
    const form = elementRef.current?.closest('form')
    form?.addEventListener('reset', handleReset)

    return () => {
      form?.removeEventListener('reset', handleReset)
    }
  }, [elementRef, handleReset])
}
