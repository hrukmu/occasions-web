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

import { getName, turnUserIntoFormValues, checkIfUserHasRequiredRole } from '@/utils'
import { useUser, useCurrentUser, useUpdateUser, useDeleteUser, useRemoveOrgFromUser, useAddOrgsToUser } from '@/apis'
import { useCallback } from 'react'
import { useAtom, useAtomValue } from 'jotai'
import { userFormValuesState, userDeleteValuesState, selectedGlobalOrganizationsState } from '@/state'
import { ModalFlow, User } from '@/types'
import { USER_FORM_DEFAULT, USER_DELETE_DEFAULT } from '@/constants'
import { DatagridEditActions } from '@/components/nova-datagrid/DatagridEditActions'
import { UserModal } from '@/components/users/UserModal'
import { UserModalDelete } from '@/components/users/UserModalDelete'
import { OrganizationsList } from '@/components/organizations/OrganizationsList'

export default function UserProfilePage() {
  const params = useParams()
  const userId = Number(params.id)

  const shouldEnableUserIdApi = Boolean(userId)
  const { data, isLoading: isFetchingUser } = useUser(userId, shouldEnableUserIdApi)
  const { data: currentUser } = useCurrentUser()
  const currentUserRole = currentUser?.role || null
  const canAdminister = checkIfUserHasRequiredRole('admin', currentUserRole || 'user')
  const globalOrganizations = useAtomValue(selectedGlobalOrganizationsState)
  const assignedOrgIds = data?.organizations?.map((org) => org.id) || []
  const availableOrganizations = globalOrganizations.filter((org) => !assignedOrgIds.includes(org.id))

  const [userFormValues, setUserFormValues] = useAtom(userFormValuesState)
  const [userDeleteValues, setUserDeleteValues] = useAtom(userDeleteValuesState)

  const { mutate: handleUpdateUser, isPending: isUpdatingUser } = useUpdateUser({
    onSuccess: () => setUserFormValues(USER_FORM_DEFAULT),
  })
  const { mutate: handleDeleteUser, isPending: isDeletingUser } = useDeleteUser({
    onSuccess: () => setUserDeleteValues(USER_DELETE_DEFAULT),
  })

  const { mutate: handleRemoveOrgFromUser, isPending: isRemovingOrg } = useRemoveOrgFromUser()
  const { mutate: handleAddOrgsToUser, isPending: isAddingOrgs } = useAddOrgsToUser()

  const handleClickEditUser = useCallback(() => {
    if (!data) {
      return
    }
    setUserFormValues(turnUserIntoFormValues(data as User, ModalFlow.Update))
  }, [data, setUserFormValues])

  const handleClickDeleteUser = useCallback(() => {
    if (!data) {
      return
    }
    setUserDeleteValues({
      userId: data.id,
      userDisplayName: getName(data.firstName, data.lastName, data.displayName),
      flow: 'Delete',
    })
  }, [data, setUserDeleteValues])

  const isLoading = isUpdatingUser || isDeletingUser || isRemovingOrg || isAddingOrgs || isFetchingUser

  const renderUser = () => {
    const userData = [
      { title: 'First Name', value: data?.firstName || '' },
      { title: 'Last Name', value: data?.lastName || '' },
      { title: 'Display Name', value: data?.displayName || '' },
      { title: 'E-mail', value: data?.email || '' },
      { title: 'Phone Number', value: data?.phoneNumber || '' },
      { title: 'Role', value: data?.role || '' },
      { title: 'Job Title', value: data?.jobTitle || '' },
      { title: 'Availability Status', value: data?.availabilityStatus || '' },
    ]

    return (
      <Stack
        component={Box}
        spacing={1}
        sx={{ border: 0, padding: 2, paddingTop: 1, justifyContent: 'center' }}
        alignItems='center'
      >
        <TableContainer>
          <Table aria-label='user profile table' sx={{ marginTop: 1 }}>
            <TableBody>
              {userData.map((row) => (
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
                    <Typography sx={{ wordBreak: 'break-word' }}>{row?.value}</Typography>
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
            {getName(data?.firstName, data?.lastName, data?.displayName)}
          </Typography>
          <DatagridEditActions
            onEdit={handleClickEditUser}
            onDelete={handleClickDeleteUser}
            shouldShowEditButton={canAdminister}
            shouldShowDeleteButton={canAdminister}
            isDisabled={isLoading}
            editButtonAriaLabel='update user'
            deleteButtonAriaLabel='delete user'
          />
        </Stack>

        <Divider variant='middle' />
        {renderUser()}
        <Divider variant='middle' />
        <Stack spacing={4} direction='row' sx={{ margin: 3, marginTop: 3 }}>
          <Box sx={{ width: '480px' }}>
            <OrganizationsList
              organizations={data?.organizations || []}
              entityId={userId}
              removeMutation={(vars, options) => handleRemoveOrgFromUser(vars as any, options as any)}
              addMutation={(vars, options) => handleAddOrgsToUser(vars as any, options as any)}
              availableOrganizations={availableOrganizations}
              ariaLabelRemove='remove organization from user'
              isLoading={isLoading}
              shouldShowAddButton={canAdminister}
              shouldShowRemoveButton={canAdminister}
            />
          </Box>
        </Stack>
      </Stack>
      <UserModal
        isLoading={isUpdatingUser}
        initialFormValues={userFormValues}
        handleCloseUserModal={() => setUserFormValues(USER_FORM_DEFAULT)}
        handleUpdateUser={handleUpdateUser}
        selectedOrgIds={data?.organizations?.map((o) => o.id) || []}
        currentUserRole={currentUserRole}
      />
      <UserModalDelete
        flow={userDeleteValues.flow}
        userDisplayName={userDeleteValues.userDisplayName}
        userId={userDeleteValues.userId}
        isLoading={isLoading}
        handleCloseUserModalDelete={() => setUserDeleteValues(USER_DELETE_DEFAULT)}
        handleDeleteUser={handleDeleteUser}
      />
    </Container>
  )
}
