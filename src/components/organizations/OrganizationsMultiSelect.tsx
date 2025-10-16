import React from 'react'
import { Controller, Control } from 'react-hook-form'
import { Autocomplete, TextField } from '@mui/material'
import { OrganizationShort } from '@/types'

interface OrganizationsMultiSelectProps {
  fieldName: string
  control: Control<any>
  isError?: boolean
  errorText?: string
  helperText?: string
  disabled?: boolean
  required?: boolean
  label?: string
  placeholder?: string
  options: OrganizationShort[]
  onInputChange?: (_newInputValue: string) => void
}

export const OrganizationsMultiSelect: React.FC<OrganizationsMultiSelectProps> = ({
  fieldName,
  control,
  isError = false,
  errorText,
  helperText,
  disabled = false,
  required = true,
  label = 'Organizations',
  placeholder = 'Search organizations...',
  options,
  onInputChange,
}) => {
  const displayText = errorText || helperText

  return (
    <Controller
      name={fieldName}
      control={control}
      render={({ field }) => (
        <Autocomplete
          multiple
          value={field.value || []}
          onChange={(_, nextValues) => field.onChange(nextValues)}
          onBlur={() => field.onBlur()}
          onInputChange={(_, newInputValue) => onInputChange?.(newInputValue)}
          options={options}
          isOptionEqualToValue={(option: OrganizationShort, value: OrganizationShort) => option.id === value.id}
          getOptionLabel={({ title }) => title || 'unknown'}
          filterSelectedOptions
          disabled={disabled}
          renderInput={(params) => (
            <TextField
              {...params}
              error={isError}
              helperText={displayText}
              label={label}
              placeholder={placeholder}
              size='small'
              // Show visual required asterisk without adding native required to the input
              slotProps={{ inputLabel: { required } }}
            />
          )}
          slotProps={{
            chip: {
              variant: 'outlined',
              color: 'primary',
              size: 'small',
            },
          }}
        />
      )}
    />
  )
}
