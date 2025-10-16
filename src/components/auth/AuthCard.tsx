'use client'

import { ReactNode } from 'react'
import { Box, Paper, Stack, SxProps, Theme } from '@mui/material'

export type AuthCardProps = {
  header?: ReactNode
  children: ReactNode
  footer?: ReactNode
  padding?: number | { xs?: number; sm?: number; md?: number; lg?: number; xl?: number }
  sx?: SxProps<Theme>
  innerSx?: SxProps<Theme>
  innerElevation?: number
}

export function AuthCard({
  header,
  children,
  footer,
  padding = { xs: 3, sm: 4 },
  innerElevation = 6,
  sx,
  innerSx,
}: AuthCardProps) {
  const responsiveBreakpoints = ['xs', 'sm', 'md', 'lg', 'xl'] as const

  type ResponsivePadding = Exclude<AuthCardProps['padding'], number>

  const getVerticalPadding = (value: AuthCardProps['padding']) => {
    if (typeof value === 'number') {
      return value + 1
    }

    if (!value) {
      return undefined
    }

    const responsivePadding: Partial<ResponsivePadding> = {}
    let hasValue = false

    responsiveBreakpoints.forEach((key) => {
      const base = value[key]
      if (typeof base === 'number') {
        responsivePadding[key] = base + 1
        hasValue = true
      }
    })

    return hasValue ? (responsivePadding as ResponsivePadding) : undefined
  }

  const outerStyles: SxProps<Theme> = {
    p: 0,
    m: 0,
    width: '100%',
    backgroundColor: 'transparent',
  }

  const mergedOuterStyles: SxProps<Theme> = Array.isArray(sx) ? [outerStyles, ...sx] : [outerStyles, sx]

  const innerBaseStyles: SxProps<Theme> = {
    width: '100%',
    borderRadius: 3,
    px: padding,
    py: getVerticalPadding(padding),
  }

  const mergedInnerStyles: SxProps<Theme> = Array.isArray(innerSx) ? [innerBaseStyles, ...innerSx] : [innerBaseStyles, innerSx]

  return (
    <Box sx={mergedOuterStyles}>
      <Stack spacing={3} alignItems='stretch'>
        {header ? <Box>{header}</Box> : null}
        <Paper elevation={innerElevation} sx={mergedInnerStyles}>
          {children}
        </Paper>
        {footer ? <Box>{footer}</Box> : null}
      </Stack>
    </Box>
  )
}
