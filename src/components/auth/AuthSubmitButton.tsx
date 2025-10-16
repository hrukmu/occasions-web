'use client'

import { Button, ButtonProps, alpha, useTheme } from '@mui/material'

export type AuthSubmitButtonProps = ButtonProps

export function AuthSubmitButton({ sx, variant, size = 'small', children, ...props }: AuthSubmitButtonProps) {
  const theme = useTheme()

  const sizePaddingMap: Record<NonNullable<ButtonProps['size']>, number> = {
    small: 1,
    medium: 1.25,
    large: 1.5,
  }

  const baseStyles = {
    py: sizePaddingMap[size] ?? 1,
    background: 'linear-gradient(135deg, #3282b8, #7209b7)',
    '&:hover': {
      background: 'linear-gradient(135deg, #2c7da0, #5f2b89)',
    },
    '&:disabled': {
      background: alpha(theme.palette.action.disabled, 0.3),
    },
  }

  const mergedStyles = Array.isArray(sx) ? [baseStyles, ...sx] : [baseStyles, sx]

  return (
    <Button {...props} size={size} variant={variant ?? 'contained'} sx={mergedStyles}>
      {children}
    </Button>
  )
}
