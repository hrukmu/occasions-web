import { forwardRef } from 'react'
import { TextField } from '@mui/material'

export const ForwardedTextField = forwardRef<HTMLInputElement, any>(
  ({ label, placeholder, size, variant, value, onChange, onBlur, error, helperText, ...props }, ref) => (
    <TextField
      {...props}
      inputRef={ref}
      label={label || placeholder}
      variant={variant || 'outlined'}
      size={size || 'small'}
      fullWidth
      value={value || ''}
      onChange={(e) => onChange?.(e.target.value)}
      onBlur={onBlur}
      error={error}
      helperText={helperText}
    />
  )
)
