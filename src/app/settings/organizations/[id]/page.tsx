'use client'

import { useParams } from 'next/navigation'
import {
  Box,
  Container,
  Divider,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from '@mui/material'

import { turnOrganizationIntoFormValues, checkIfUserHasRequiredRole } from '@/utils'
import { useOrganization, useCurrentUser, useUpdateOrganization, useDeleteOrganization } from '@/apis'
import { useCallback } from 'react'
import { useAtom } from 'jotai'
import { organizationFormValuesState, organizationDeleteValuesState } from '@/state'
import { ModalFlow, Organization } from '@/types'
import { ORGANIZATION_FORM_DEFAULT, ORGANIZATION_DELETE_DEFAULT } from '@/constants'
import { DatagridEditActions } from '@/components/nova-datagrid/DatagridEditActions'
import { OrganizationModal } from '@/components/organizations/OrganizationModal'
import { OrganizationModalDelete } from '@/components/organizations/OrganizationModalDelete'
import { UserChips } from '@/components/users/UserChips'

export default function OrganizationProfilePage() {
  const params = useParams()
  const orgId = Number(params.id)

  const shouldEnableOrgIdApi = Boolean(orgId)
  const { data, isLoading: isFetchingOrganization } = useOrganization(orgId, shouldEnableOrgIdApi)
  const { data: currentUser } = useCurrentUser()
  const currentUserRole = currentUser?.role || null
  const canAdminister = checkIfUserHasRequiredRole('admin', currentUserRole || 'user')

  const [organizationFormValues, setOrganizationFormValues] = useAtom(organizationFormValuesState)
  const [organizationDeleteValues, setOrganizationDeleteValues] = useAtom(organizationDeleteValuesState)

  const { mutate: handleUpdateOrganization, isPending: isUpdatingOrganization } = useUpdateOrganization({
    onSuccess: () => setOrganizationFormValues(ORGANIZATION_FORM_DEFAULT),
  })
  const { mutate: handleDeleteOrganization, isPending: isDeletingOrganization } = useDeleteOrganization({
    onSuccess: () => setOrganizationDeleteValues(ORGANIZATION_DELETE_DEFAULT),
  })

  const handleClickEditOrganization = useCallback(() => {
    if (!data) {
      return
    }
    setOrganizationFormValues(turnOrganizationIntoFormValues(data as Organization, ModalFlow.Update))
  }, [data, setOrganizationFormValues])

  const handleClickDeleteOrganization = useCallback(() => {
    if (!data) {
      return
    }
    setOrganizationDeleteValues({
      orgId: data.id,
      orgTitle: data.title,
      flow: 'Delete',
    })
  }, [data, setOrganizationDeleteValues])

  const isLoading = isUpdatingOrganization || isDeletingOrganization || isFetchingOrganization

  const renderOrganization = () => {
    const organizationData = [
      { title: 'Title', value: data?.title || '' },
      { title: 'Status', value: data?.status || '' },
      { title: 'Description', value: data?.description || '' },
      { title: 'Website URL', value: data?.websiteUrl || '' },
      { title: 'Phone Number', value: data?.hqPhoneNumber || '' },
      { title: 'Address', value: `${data?.hqStreetAddressOne || ''} ${data?.hqStreetAddressTwo || ''}`.trim() },
      { title: 'City, State ZIP', value: `${data?.hqCity || ''} ${data?.hqProvince || ''} ${data?.hqZipCode || ''}`.trim() },
      { title: 'Country', value: data?.hqCountry || '' },
      { title: 'Notes', value: data?.notes || '' },
      {
        title: 'Users',
        value: data?.users && data.users.length > 0 ? <UserChips users={data.users} maxToRender={5} /> : 'No users',
      },
    ]

    return (
      <Stack
        component={Box}
        spacing={1}
        sx={{ border: 0, padding: 2, paddingTop: 1, justifyContent: 'center' }}
        alignItems='center'
      >
        <TableContainer>
          <Table aria-label='organization profile table' sx={{ marginTop: 1 }}>
            <TableBody>
              {organizationData.map((row) => (
                <TableRow key={row.title}>
                  <TableCell
                    sx={{ display: 'table-cell', verticalAlign: 'top', padding: 1, border: 0 }}
                    component='th'
                    scope='row'
                    width='30%'
                  >
                    {row.title}
                  </TableCell>
                  <TableCell sx={{ padding: 1, border: 0, display: 'table-cell' }} align='left'>
                    {['string', 'number'].includes(typeof row.value) ? (
                      <Typography sx={{ wordBreak: 'break-word' }}>{row.value}</Typography>
                    ) : (
                      row.value
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    )
  }

  return (
    <Container maxWidth='xl'>
      <Stack component={Paper} color='default' sx={{ borderRadius: 2, marginBottom: 3 }}>
        <Stack
          spacing={1}
          justifyContent='space-between'
          direction='row'
          alignItems='center'
          sx={{ marginLeft: 2, marginTop: 1, marginRight: 2 }}
        >
          <Typography variant='h5' sx={{ padding: 2, paddingLeft: 1, margin: 0 }}>
            {data?.title || ''}
          </Typography>
          <DatagridEditActions
            onEdit={handleClickEditOrganization}
            onDelete={handleClickDeleteOrganization}
            shouldShowEditButton={canAdminister}
            shouldShowDeleteButton={canAdminister}
            isDisabled={isLoading}
            editButtonAriaLabel='update organization'
            deleteButtonAriaLabel='delete organization'
          />
        </Stack>

        <Divider variant='middle' />
        {renderOrganization()}
      </Stack>
      <OrganizationModal
        isLoading={isUpdatingOrganization}
        initialFormValues={organizationFormValues}
        handleCloseOrganizationModal={() => setOrganizationFormValues(ORGANIZATION_FORM_DEFAULT)}
        handleUpdateOrganization={handleUpdateOrganization}
      />
      <OrganizationModalDelete
        flow={organizationDeleteValues.flow}
        organizationTitle={organizationDeleteValues.orgTitle}
        orgId={organizationDeleteValues.orgId}
        isLoading={isLoading}
        handleCloseOrganizationModalDelete={() => setOrganizationDeleteValues(ORGANIZATION_DELETE_DEFAULT)}
        handleDeleteOrganization={handleDeleteOrganization}
      />
    </Container>
  )
}
