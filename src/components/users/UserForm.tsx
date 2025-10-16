import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Autocomplete, Box, Stack, TextField, Checkbox, FormControlLabel } from '@mui/material'
import PhoneInput from 'react-phone-number-input'
import { CreateUserDto, UpdateUserDto, UserFormSchema, UserAvailabilityStatus, userFormSchema, UserRole } from '@/types'
import { turnFormValuesIntoCreateUserDto, turnFormValuesIntoUpdateUserDto, checkIfUserHasRequiredRole } from '@/utils'
import { userAvailabilityStatuses, userRoles } from '@/constants'
import { useOrganizations } from '@/apis'
import { useDebounce } from '@/hooks'
import { StandardDialogActions } from '../modals/StandardDialogActions'
import { OrganizationsMultiSelect } from '../organizations'
import { FeatureFlag } from '../feature-flag/FeatureFlag'
import { ForwardedTextField } from '../custom'

interface UserFormProps {
  isLoading: boolean
  handleClose: () => void
  handleCreateNewUser?: (_args: CreateUserDto) => void
  handleUpdateUser?: (_args: UpdateUserDto) => void
  initialFormValues: UserFormSchema
  selectedOrgIds: number[]
  currentUserRole: UserRole | null
}

export const UserForm: React.FC<UserFormProps> = ({
  handleClose,
  isLoading,
  handleCreateNewUser,
  handleUpdateUser,
  initialFormValues,
  selectedOrgIds,
  currentUserRole,
}) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormSchema>({
    defaultValues: initialFormValues,
    resolver: zodResolver(userFormSchema),
  })

  // Search state for organizations with debouncing
  const [organizationSearchText, setOrganizationSearchText] = useState('')
  const debouncedOrganizationSearch = useDebounce(organizationSearchText, 300)

  // Fetch organizations for multiselect
  const orgsAttrs = {
    orgIds: selectedOrgIds,
    sortModel: [],
    expressions: [],
    offset: 0,
    limit: 100,
    searchText: debouncedOrganizationSearch || undefined,
  }
  const { data: orgsData } = useOrganizations(orgsAttrs, selectedOrgIds.length > 0)
  const allOrgs = orgsData?.organizations || []

  const onSubmit = (values: UserFormSchema) => {
    if (initialFormValues.flow === 'Create' && handleCreateNewUser) {
      const payload = turnFormValuesIntoCreateUserDto(values)
      handleCreateNewUser(payload)
    }
    if (initialFormValues.flow === 'Update' && initialFormValues.userId && handleUpdateUser) {
      const payload = turnFormValuesIntoUpdateUserDto(values)
      handleUpdateUser(payload)
    }
  }

  const roleOptions: UserRole[] = React.useMemo(() => {
    const current = currentUserRole || 'user'
    return userRoles.filter((role) => checkIfUserHasRequiredRole(role, current))
  }, [currentUserRole])
  const availabilityOptions = userAvailabilityStatuses.filter((status) => status !== null)
  const activeCheckboxId = React.useId()

  return (
    <Stack component='form' spacing={2} noValidate onSubmit={handleSubmit(onSubmit)} sx={{ width: '500px' }}>
      <Stack direction='row' spacing={2}>
        <Box width='50%'>
          <TextField
            required
            fullWidth
            label='First Name'
            size='small'
            disabled={isLoading}
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
            {...register('firstName')}
          />
        </Box>
        <Box width='50%'>
          <TextField
            required
            fullWidth
            label='Last Name'
            size='small'
            disabled={isLoading}
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
            {...register('lastName')}
          />
        </Box>
      </Stack>

      <TextField
        required
        fullWidth
        label='Email Address'
        size='small'
        disabled={isLoading}
        error={!!errors.email}
        helperText={errors.email?.message}
        {...register('email')}
      />

      <TextField
        fullWidth
        label='Display Name'
        size='small'
        disabled={isLoading}
        error={!!errors.displayName}
        helperText={errors.displayName?.message}
        {...register('displayName')}
      />

      <TextField
        fullWidth
        label='Job Title'
        size='small'
        disabled={isLoading}
        error={!!errors.jobTitle}
        helperText={errors.jobTitle?.message}
        {...register('jobTitle')}
      />

      <Stack direction='row' spacing={2}>
        <Box width='50%'>
          <Controller
            name='phoneNumber'
            control={control}
            render={({ field, fieldState }) => (
              <PhoneInput
                international
                defaultCountry='US'
                placeholder='Phone Number'
                inputComponent={ForwardedTextField}
                disabled={isLoading}
                variant='outlined'
                value={field.value || undefined}
                onChange={(v) => field.onChange(v)}
                onBlur={field.onBlur}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />
        </Box>
        <Box width='50%'>
          <Controller
            name='availabilityStatus'
            control={control}
            render={({ field, fieldState }) => (
              <Autocomplete
                value={field.value ?? null}
                onChange={(_, v: UserAvailabilityStatus | null) => field.onChange(v)}
                onBlur={field.onBlur}
                options={availabilityOptions}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label='Availability Status'
                    size='small'
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />
            )}
          />
        </Box>
      </Stack>

      <Controller
        name='role'
        control={control}
        render={({ field, fieldState }) => (
          <Autocomplete
            value={field.value ?? null}
            onChange={(_, v: UserRole | null) => field.onChange(v)}
            onBlur={field.onBlur}
            options={roleOptions}
            renderInput={(params) => (
              <TextField
                {...params}
                required
                label='Role'
                size='small'
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />
        )}
      />

      <OrganizationsMultiSelect
        fieldName='organizations'
        control={control}
        isError={!!errors.organizations}
        errorText={errors.organizations?.message}
        disabled={isLoading || initialFormValues.flow === 'Update'}
        options={allOrgs}
        onInputChange={setOrganizationSearchText}
      />

      <Controller
        name='isActive'
        control={control}
        render={({ field }) => (
          <Stack direction='row' alignItems='center' spacing={1} sx={{ width: 'fit-content' }}>
            <Checkbox
              id={activeCheckboxId}
              checked={field.value}
              onChange={(e) => field.onChange(e.target.checked)}
              disabled={isLoading}
              slotProps={{ input: { 'aria-label': 'Active User' } }}
            />
            <Box
              component='label'
              htmlFor={activeCheckboxId}
              sx={{ cursor: isLoading ? 'default' : 'pointer', userSelect: 'none', fontSize: 14 }}
            >
              Active User
            </Box>
          </Stack>
        )}
      />

      <FeatureFlag isInternalOnly>
        <Controller
          name='isInternal'
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={<Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)} disabled={isLoading} />}
              label='Internal User'
            />
          )}
        />
      </FeatureFlag>

      <StandardDialogActions onCancel={handleClose} isLoading={isLoading} />
    </Stack>
  )
}
