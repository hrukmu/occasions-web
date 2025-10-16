'use client'

import { TextField, TextFieldProps, alpha, useTheme } from '@mui/material'

export type AuthTextFieldProps = TextFieldProps

export function AuthTextField({ sx, InputProps, size = 'small', ...props }: AuthTextFieldProps) {
  const theme = useTheme()

  return (
    <TextField
      {...props}
      required={props.required ?? true}
      size={size}
      InputProps={InputProps}
      sx={
        Array.isArray(sx)
          ? [
              {
                '& .MuiOutlinedInput-root': {
                  backdropFilter: 'blur(10px)',
                  background: alpha(theme.palette.background.paper, 0.8),
                },
              },
              ...sx,
            ]
          : [
              {
                '& .MuiOutlinedInput-root': {
                  backdropFilter: 'blur(10px)',
                  background: alpha(theme.palette.background.paper, 0.8),
                },
              },
              sx,
            ]
      }
    />
  )
}
