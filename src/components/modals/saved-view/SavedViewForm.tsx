import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Stack, TextField } from '@mui/material'
import { CreateSavedViewDto, UpdateSavedViewDto, SavedViewFormSchema, savedViewFormSchema } from '@/types'
import { turnFormValuesIntoCreateSavedViewDto, turnFormValuesIntoUpdateSavedViewDto } from '@/utils'
import { StandardDialogActions } from '../StandardDialogActions'

interface SavedViewFormProps {
  isLoading: boolean
  handleClose: () => void
  handleCreateNewSavedView?: (_args: CreateSavedViewDto) => void
  handleUpdateSavedView?: (_args: UpdateSavedViewDto) => void
  initialFormValues: SavedViewFormSchema
  userId: number
}

export const SavedViewForm: React.FC<SavedViewFormProps> = ({
  handleClose,
  isLoading,
  handleCreateNewSavedView,
  handleUpdateSavedView,
  initialFormValues,
  userId,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SavedViewFormSchema>({ defaultValues: initialFormValues, resolver: zodResolver(savedViewFormSchema) })

  const onSubmit = (values: SavedViewFormSchema) => {
    if (initialFormValues.flow === 'Create' && handleCreateNewSavedView) {
      const payload = turnFormValuesIntoCreateSavedViewDto({ ...values, state: initialFormValues.state }, userId)
      handleCreateNewSavedView(payload)
    }
    if (initialFormValues.flow === 'Update' && handleUpdateSavedView) {
      const payload = turnFormValuesIntoUpdateSavedViewDto({ ...values, state: initialFormValues.state }, userId)
      handleUpdateSavedView(payload)
    }
  }

  return (
    <Stack component='form' spacing={2} noValidate onSubmit={handleSubmit(onSubmit)} sx={{ width: '500px' }}>
      <TextField
        required
        fullWidth
        label='View Name'
        size='small'
        disabled={isLoading}
        error={!!errors.title}
        helperText={errors.title?.message}
        {...register('title')}
      />
      <StandardDialogActions onCancel={handleClose} isLoading={isLoading} />
    </Stack>
  )
}
