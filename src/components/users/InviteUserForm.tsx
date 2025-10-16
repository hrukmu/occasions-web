'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Stack, TextField } from '@mui/material'
import { AxiosError } from 'axios'
import { UseMutateFunction } from '@tanstack/react-query'
import { InviteUserDto, InviteUserFormSchema, inviteUserFormSchema, User } from '@/types'
import { useOrganizations } from '@/apis'
import { useDebounce } from '@/hooks'
import { OrganizationsMultiSelect } from '@/components/organizations/OrganizationsMultiSelect'
import { StandardDialogActions } from '@/components/modals/StandardDialogActions'

interface InviteUserFormProps {
  initialFormValues: InviteUserFormSchema
  isLoading: boolean
  handleInviteUser?: UseMutateFunction<User, AxiosError<any, any> | Error, InviteUserDto, unknown>
  handleClose: () => void
  selectedOrgIds: number[]
}

const turnInviteFormValuesIntoInviteUserDto = (values: InviteUserFormSchema): InviteUserDto => {
  return {
    email: values.email,
    orgIds: values.organizations.map((org) => org.id),
  }
}

export const InviteUserForm: React.FC<InviteUserFormProps> = ({
  initialFormValues,
  isLoading,
  handleInviteUser,
  handleClose,
  selectedOrgIds,
}) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<InviteUserFormSchema>({
    defaultValues: initialFormValues,
    resolver: zodResolver(inviteUserFormSchema),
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

  const onSubmit = (values: InviteUserFormSchema) => {
    if (handleInviteUser) {
      const payload = turnInviteFormValuesIntoInviteUserDto(values)
      handleInviteUser(payload)
    }
  }

  return (
    <Stack component='form' spacing={2} noValidate onSubmit={handleSubmit(onSubmit)} sx={{ width: '500px' }}>
      <TextField
        required
        fullWidth
        label='Email Address'
        placeholder='Enter email address to invite'
        size='small'
        disabled={isLoading}
        error={!!errors.email}
        helperText={errors.email?.message}
        {...register('email')}
      />

      <OrganizationsMultiSelect
        fieldName='organizations'
        control={control}
        label='Organizations'
        placeholder='Select organizations...'
        isError={!!errors.organizations}
        errorText={errors.organizations?.message}
        disabled={isLoading}
        options={allOrgs}
        onInputChange={setOrganizationSearchText}
      />

      <StandardDialogActions onCancel={handleClose} isLoading={isLoading} />
    </Stack>
  )
}