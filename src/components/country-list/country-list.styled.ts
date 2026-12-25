import type React from 'react'
import InputBase, { type InputBaseProps } from '@mui/material/InputBase'
import { styled } from '@mui/material/styles'
import {
  callingCodeClass,
  flagContainerClass,
  listItemTextCountryClass,
  menuItemClass
} from '@shared/constants/classes'

export const Container: React.ComponentType<React.ComponentProps<'div'>> =
  styled('div')({
    display: 'flex',
    flexDirection: 'column',
    maxHeight: 'inherit'
  })

export const SearchField: React.ComponentType<InputBaseProps> = styled(
  InputBase
)(({ theme }) => {
  return {
    flexShrink: 0,
    paddingBlock: 6,
    paddingInline: 16,
    borderBlockEnd: `1px solid ${(theme.vars ?? theme).palette.divider}`,

    '&[data-hidden="true"]': {
      position: 'absolute',
      opacity: 0,
      pointerEvents: 'none'
    }
  }
})

export const List: React.ComponentType<React.ComponentProps<'ul'>> = styled(
  'ul'
)(({ theme }) => {
  const { palette } = theme.vars ?? theme

  return {
    margin: 0,
    paddingBlock: 8,
    paddingInline: 0,
    listStyle: 'none',
    overflowY: 'auto',
    overscrollBehavior: 'contain',

    '&:empty': {
      display: 'none'
    },

    [`& .${menuItemClass}`]: {
      ...theme.typography.body1,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      minHeight: 36,
      paddingInline: 16,
      cursor: 'pointer',
      contentVisibility: 'auto',
      containIntrinsicBlockSize: 'auto 36px',
      WebkitTapHighlightColor: 'transparent',

      [`& .${flagContainerClass}`]: {
        display: 'flex',
        flexShrink: 0,
        minWidth: 26
      },

      [`& .${listItemTextCountryClass}`]: {
        flexGrow: 1
      },

      [`& .${callingCodeClass}`]: {
        ...theme.typography.body2,
        color: palette.text.secondary
      },

      '&[aria-selected="true"]': {
        backgroundColor: theme.alpha(
          palette.primary.main,
          palette.action.selectedOpacity
        )
      },

      '&.Mui-focused': {
        backgroundColor: palette.action.hover
      },

      '&.Mui-focused[aria-selected="true"]': {
        backgroundColor: theme.alpha(
          palette.primary.main,
          `${palette.action.selectedOpacity} + ${palette.action.hoverOpacity}`
        )
      },

      '@media (pointer: coarse)': {
        minHeight: 48,
        containIntrinsicBlockSize: 'auto 48px'
      }
    }
  }
})

export const NoOptions: React.ComponentType<React.ComponentProps<'output'>> =
  styled('output')(({ theme }) => {
    return {
      ...theme.typography.body1,
      display: 'block',
      color: (theme.vars ?? theme).palette.text.secondary,

      '&:not(:empty)': {
        paddingBlock: 14,
        paddingInline: 16
      }
    }
  })
