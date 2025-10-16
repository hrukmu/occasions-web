import { AxiosError } from 'axios'
import { UseMutateFunction } from '@tanstack/react-query'
import { InviteUserForm } from './InviteUserForm'
import { InviteUserDto, User, InviteUserFormSchema } from '@/types'
import { MainModal } from '../modals/MainModal'

interface InviteUserModalProps {
  isLoading: boolean
  initialFormValues: InviteUserFormSchema
  handleCloseInviteUserModal: () => void
  handleInviteUser?: UseMutateFunction<User, AxiosError<any, any> | Error, InviteUserDto, unknown>
  selectedOrgIds: number[]
}

export const InviteUserModal: React.FC<InviteUserModalProps> = ({
  isLoading,
  initialFormValues,
  handleCloseInviteUserModal,
  handleInviteUser,
  selectedOrgIds,
}) => {
  return (
    <MainModal
      title='Invite user'
      isOpen={!!initialFormValues.flow}
      handleClose={handleCloseInviteUserModal}
    >
      <InviteUserForm
        initialFormValues={initialFormValues}
        isLoading={isLoading}
        handleInviteUser={handleInviteUser}
        handleClose={handleCloseInviteUserModal}
        selectedOrgIds={selectedOrgIds}
      />
    </MainModal>
  )
}