import { AxiosError } from 'axios'
import { UseMutateFunction } from '@tanstack/react-query'
import { UserForm } from './UserForm'
import { CreateUserDto, User, UserFormSchema, UpdateUserDto, UserRole } from '@/types'
import { MainModal } from '../modals/MainModal'

interface UserModalProps {
  isLoading: boolean
  initialFormValues: UserFormSchema
  handleCloseUserModal: () => void
  handleCreateNewUser?: UseMutateFunction<User, AxiosError<any, any> | Error, CreateUserDto, unknown>
  handleUpdateUser?: UseMutateFunction<User, AxiosError<any, any> | Error, UpdateUserDto, unknown>
  selectedOrgIds: number[]
  currentUserRole?: UserRole | null
}

export const UserModal: React.FC<UserModalProps> = ({
  isLoading,
  initialFormValues,
  handleCloseUserModal,
  handleCreateNewUser,
  handleUpdateUser,
  selectedOrgIds,
  currentUserRole = null,
}) => {
  return (
    <MainModal
      title={`${initialFormValues.flow || ''} user`}
      isOpen={!!initialFormValues.flow}
      handleClose={handleCloseUserModal}
    >
      <UserForm
        initialFormValues={initialFormValues}
        isLoading={isLoading}
        handleCreateNewUser={handleCreateNewUser}
        handleUpdateUser={handleUpdateUser}
        handleClose={handleCloseUserModal}
        selectedOrgIds={selectedOrgIds}
        currentUserRole={currentUserRole}
      />
    </MainModal>
  )
}
