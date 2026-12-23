import React from 'react'
import type { MuiTelInputProps } from '@shared/types/mui-tel-input'

type UseAnchorParams = Pick<MuiTelInputProps, 'disableDropdown' | 'disabled'>

export function useAnchor({ disabled, disableDropdown }: UseAnchorParams) {
  const anchorRef = React.useRef<HTMLDivElement | null>(null)
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null)

  const openMenu = () => {
    if (!disabled || !disableDropdown) {
      setAnchorEl(anchorRef.current)
    }
  }

  const closeMenu = () => {
    setAnchorEl(null)
  }

  return {
    anchorRef,
    anchorEl,
    openMenu,
    closeMenu
  }
}
