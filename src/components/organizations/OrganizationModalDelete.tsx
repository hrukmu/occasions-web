import { DeleteOrganizationDto, ModalDeleteFlow } from '@/types'
import { DeleteModal } from '../modals/DeleteModal'

interface OrganizationModalDeleteProps {
  flow: ModalDeleteFlow
  organizationTitle?: string
  isLoading: boolean
  orgId?: number
  handleCloseOrganizationModalDelete: () => void
  handleDeleteOrganization: (_args: DeleteOrganizationDto) => void
}
export const OrganizationModalDelete: React.FC<OrganizationModalDeleteProps> = ({
  flow,
  organizationTitle,
  orgId,
  isLoading,
  handleCloseOrganizationModalDelete,
  handleDeleteOrganization,
}) => {
  const onDeleteOrganization = () => {
    if (orgId) {
      handleDeleteOrganization({ orgId })
    }
  }

  return (
    <DeleteModal
      isLoading={isLoading}
      title='Delete organization'
      helperText={`Delete ${organizationTitle || 'unknown'} organization`}
      isOpen={flow === 'Delete'}
      handleSubmit={() => onDeleteOrganization()}
      handleClose={handleCloseOrganizationModalDelete}
    />
  )
}
