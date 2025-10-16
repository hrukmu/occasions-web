import { DeleteUserDto, ModalDeleteFlow } from '@/types'
import { DeleteModal } from '../modals/DeleteModal'

interface UserModalDeleteProps {
  flow: ModalDeleteFlow
  userDisplayName?: string
  isLoading: boolean
  userId?: number
  handleCloseUserModalDelete: () => void
  handleDeleteUser: (_args: DeleteUserDto) => void
}

export const UserModalDelete: React.FC<UserModalDeleteProps> = ({
  flow,
  userDisplayName,
  userId,
  isLoading,
  handleCloseUserModalDelete,
  handleDeleteUser,
}) => {
  const onDeleteUser = () => {
    if (userId) {
      handleDeleteUser({ userId })
    }
  }

  return (
    <DeleteModal
      isLoading={isLoading}
      title='Delete user'
      helperText={`Delete ${userDisplayName || 'unknown'} user`}
      isOpen={flow === 'Delete'}
      handleSubmit={() => onDeleteUser()}
      handleClose={handleCloseUserModalDelete}
    />
  )
}