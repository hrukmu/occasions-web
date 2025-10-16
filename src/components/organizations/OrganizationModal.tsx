import { AxiosError } from 'axios'
import { UseMutateFunction } from '@tanstack/react-query'
import { OrganizationForm } from './OrganizationForm'
import { CreateOrganizationDto, Organization, OrganizationFormSchema, UpdateOrganizationDto } from '@/types'
import { MainModal } from '../modals/MainModal'

interface OrganizationModalProps {
  isLoading: boolean
  initialFormValues: OrganizationFormSchema
  handleCloseOrganizationModal: () => void
  handleCreateNewOrganization?: UseMutateFunction<Organization, AxiosError<any, any> | Error, CreateOrganizationDto, unknown>
  handleUpdateOrganization?: UseMutateFunction<Organization, AxiosError<any, any> | Error, UpdateOrganizationDto, unknown>
}
export const OrganizationModal: React.FC<OrganizationModalProps> = ({
  isLoading,
  initialFormValues,
  handleCloseOrganizationModal,
  handleCreateNewOrganization,
  handleUpdateOrganization,
}) => {
  return (
    <MainModal
      title={`${initialFormValues.flow || ''} organization`}
      isOpen={!!initialFormValues.flow}
      handleClose={handleCloseOrganizationModal}
    >
      <OrganizationForm
        initialFormValues={initialFormValues}
        isLoading={isLoading}
        handleCreateNewOrganization={handleCreateNewOrganization}
        handleUpdateOrganization={handleUpdateOrganization}
        handleClose={handleCloseOrganizationModal}
      />
    </MainModal>
  )
}
