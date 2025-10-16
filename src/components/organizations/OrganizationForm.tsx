import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Autocomplete, Box, Stack, TextField } from '@mui/material'
import PhoneInput from 'react-phone-number-input'
import {
  CreateOrganizationDto,
  UpdateOrganizationDto,
  OrganizationStatus,
  OrganizationFormSchema,
  organizationFormSchema,
} from '@/types'
import { turnFormValuesIntoCreateOrganizationDto, turnFormValuesIntoUpdateOrganizationDto } from '@/utils'
import { organizationStatuses } from '@/constants'
import { ForwardedTextField } from '../custom'
import { StandardDialogActions } from '../modals/StandardDialogActions'

interface OrganizationFormProps {
  isLoading: boolean
  handleClose: () => void
  handleCreateNewOrganization?: (_args: CreateOrganizationDto) => void
  handleUpdateOrganization?: (_args: UpdateOrganizationDto) => void
  initialFormValues: OrganizationFormSchema
}

export const OrganizationForm: React.FC<OrganizationFormProps> = ({
  handleClose,
  isLoading,
  handleCreateNewOrganization,
  handleUpdateOrganization,
  initialFormValues,
}) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OrganizationFormSchema>({ defaultValues: initialFormValues, resolver: zodResolver(organizationFormSchema) })

  const onSubmit = (values: OrganizationFormSchema) => {
    if (initialFormValues.flow === 'Create' && handleCreateNewOrganization) {
      const payload = turnFormValuesIntoCreateOrganizationDto(values)
      handleCreateNewOrganization(payload)
    }
    if (initialFormValues.flow === 'Update' && initialFormValues.orgId && handleUpdateOrganization) {
      const payload = turnFormValuesIntoUpdateOrganizationDto(values)
      handleUpdateOrganization(payload)
    }
  }

  return (
    <Stack component='form' spacing={2} noValidate onSubmit={handleSubmit(onSubmit)} sx={{ width: '500px' }}>
      <TextField
        required
        fullWidth
        label='Organization Name'
        size='small'
        disabled={isLoading}
        error={!!errors.title}
        helperText={errors.title?.message}
        {...register('title')}
      />
      <TextField
        multiline
        fullWidth
        label='Description'
        size='small'
        rows={3}
        disabled={isLoading}
        error={!!errors.description}
        helperText={errors.description?.message}
        {...register('description')}
      />
      <TextField
        multiline
        fullWidth
        label='Notes'
        size='small'
        rows={3}
        disabled={isLoading}
        error={!!errors.notes}
        helperText={errors.notes?.message}
        {...register('notes')}
      />
      <Controller
        name='status'
        control={control}
        render={({ field, fieldState }) => (
          <Autocomplete
            value={field.value ?? null}
            onChange={(_, v: OrganizationStatus | null) => field.onChange(v)}
            onBlur={field.onBlur}
            options={organizationStatuses}
            renderInput={(params) => (
              <TextField
                {...params}
                required
                label='Status'
                size='small'
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />
        )}
      />
      <Stack direction='row' spacing={2}>
        <Box width='50%'>
          <Controller
            name='hqPhoneNumber'
            control={control}
            render={({ field, fieldState }) => (
              <PhoneInput
                international
                defaultCountry='US'
                placeholder='HQ Phone Number'
                inputComponent={ForwardedTextField}
                disabled={isLoading}
                variant='outlined'
                value={field.value}
                onChange={(v) => field.onChange(v)}
                onBlur={field.onBlur}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />
        </Box>
        <Box width='50%'>
          <TextField
            fullWidth
            label='Website Url'
            size='small'
            disabled={isLoading}
            error={!!errors.websiteUrl}
            helperText={errors.websiteUrl?.message}
            {...register('websiteUrl')}
          />
        </Box>
      </Stack>
      <TextField
        fullWidth
        label='Street Address 1'
        size='small'
        disabled={isLoading}
        error={!!errors.hqStreetAddressOne}
        helperText={errors.hqStreetAddressOne?.message}
        {...register('hqStreetAddressOne')}
      />
      <TextField
        fullWidth
        label='Street Address 2'
        size='small'
        disabled={isLoading}
        error={!!errors.hqStreetAddressTwo}
        helperText={errors.hqStreetAddressTwo?.message}
        {...register('hqStreetAddressTwo')}
      />
      <Stack direction='row' spacing={2}>
        <TextField
          fullWidth
          label='City'
          size='small'
          disabled={isLoading}
          error={!!errors.hqCity}
          helperText={errors.hqCity?.message}
          {...register('hqCity')}
        />
        <TextField
          fullWidth
          label='State or Province'
          size='small'
          disabled={isLoading}
          error={!!errors.hqProvince}
          helperText={errors.hqProvince?.message}
          {...register('hqProvince')}
        />
      </Stack>
      <Stack direction='row' spacing={2}>
        <TextField
          fullWidth
          label='Zip Code'
          size='small'
          disabled={isLoading}
          error={!!errors.hqZipCode}
          helperText={errors.hqZipCode?.message}
          {...register('hqZipCode')}
        />
        <TextField
          fullWidth
          label='Country'
          size='small'
          disabled={isLoading}
          error={!!errors.hqCountry}
          helperText={errors.hqCountry?.message}
          {...register('hqCountry')}
        />
      </Stack>
      <StandardDialogActions onCancel={handleClose} isLoading={isLoading} />
    </Stack>
  )
}
