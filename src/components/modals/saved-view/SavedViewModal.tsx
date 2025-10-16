import { AxiosError } from 'axios'
import { UseMutateFunction } from '@tanstack/react-query'
import { CreateSavedViewDto, SavedViewFormSchema, UpdateSavedViewDto, User } from '@/types'
import { MainModal } from '../MainModal'
import { SavedViewForm } from './SavedViewForm'

interface SavedViewModalProps {
  isLoading: boolean
  initialFormValues: SavedViewFormSchema
  helperText?: string
  handleCloseSavedViewModal: () => void
  handleCreateNewSavedView?: UseMutateFunction<User, AxiosError<any, any> | Error, CreateSavedViewDto, () => void>
  handleUpdateSavedView?: UseMutateFunction<User, AxiosError<any, any> | Error, UpdateSavedViewDto, () => void>
  userId: number
}

export const SavedViewModal: React.FC<SavedViewModalProps> = ({
  isLoading,
  initialFormValues,
  helperText,
  handleCloseSavedViewModal,
  handleCreateNewSavedView,
  handleUpdateSavedView,
  userId,
}) => {
  return (
    <MainModal
      title={`${initialFormValues.flow || ''} saved view`}
      helperText={helperText}
      isOpen={!!initialFormValues.flow}
      handleClose={handleCloseSavedViewModal}
    >
      <SavedViewForm
        initialFormValues={initialFormValues}
        isLoading={isLoading}
        handleCreateNewSavedView={handleCreateNewSavedView}
        handleUpdateSavedView={handleUpdateSavedView}
        handleClose={handleCloseSavedViewModal}
        userId={userId}
      />
    </MainModal>
  )
}
