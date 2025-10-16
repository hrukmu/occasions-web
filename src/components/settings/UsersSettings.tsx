'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Paper } from '@mui/material'
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid'
import { useWindowSize } from '@react-hook/window-size'
import { useAtom, useAtomValue } from 'jotai'
import {
  selectedGlobalOrganizationIdsState,
  userDeleteValuesState,
  userFormValuesState,
  inviteUserFormValuesState,
} from '@/state'
import { DatagridState, DatagridPaginationModel, User, ModalFlow } from '@/types'
import {
  useCurrentUser,
  useCurrentUserFull,
  useUsers,
  useCreateNewUser,
  useDeleteUser,
  useUpdateUser,
  useInviteUser,
} from '@/apis'
import { useDebounce } from '@/hooks'
import {
  USERS_DATAGRID_STORAGE_KEY,
  USERS_DATAGRID_DEFAULT_STATE,
  DEFAULT_DATAGRID_PAGINATION,
  USER_DELETE_DEFAULT,
  USER_FORM_DEFAULT,
  INVITE_USER_FORM_DEFAULT,
  userAvailabilityStatuses,
  userRoles,
} from '@/constants'
import {
  loadDatagridCurrentSavedView,
  loadDatagridState,
  persistDatagridCurrentSavedView,
  persistDatagridState,
  turnDatagridFilterIntoExpressions,
  getUserDisplayName,
  novaNumberFilterOperator,
  novaStringFilterOperator,
  turnUserIntoFormValues,
  checkIfUserHasRequiredRole,
} from '@/utils'
import { UserModalDelete } from '@/components/users/UserModalDelete'
import { UserModal } from '@/components/users/UserModal'
import { InviteUserModal } from '@/components/users/InviteUserModal'
import { CustomDatagrid } from '@/components/nova-datagrid'
import { OrganizationChips } from '@/components/button/OrganizationChips'
import { UserChips } from '@/components/users/UserChips'
import { DatagridEditActions } from '@/components/nova-datagrid/DatagridEditActions'

export const UsersSettings = () => {
  const [, height] = useWindowSize()
  const selectedGlobalOrgIds = useAtomValue(selectedGlobalOrganizationIdsState)

  const initialDatagridState = loadDatagridState(USERS_DATAGRID_STORAGE_KEY, USERS_DATAGRID_DEFAULT_STATE)
  const [datagridState, setDatagridState] = useState<DatagridState>(initialDatagridState)
  const initialDatagridCurrentView = loadDatagridCurrentSavedView(USERS_DATAGRID_STORAGE_KEY)
  const [currentSavedView, setCurrentSavedView] = useState<string | null>(initialDatagridCurrentView)

  useEffect(() => {
    persistDatagridState(USERS_DATAGRID_STORAGE_KEY, datagridState)
  }, [datagridState])

  useEffect(() => {
    persistDatagridCurrentSavedView(USERS_DATAGRID_STORAGE_KEY, currentSavedView)
  }, [currentSavedView])

  const [paginationModel, setPaginationModel] = useState<DatagridPaginationModel>(DEFAULT_DATAGRID_PAGINATION)
  const [searchText, setSearchText] = useState<string>('')
  const debouncedSearchText = useDebounce(searchText, 300)

  // Reset pagination when search text changes
  useEffect(() => {
    if (debouncedSearchText !== searchText) {
      return // Only reset when debounced value actually changes
    }
    setPaginationModel((prev) => ({ ...prev, page: 0 }))
  }, [debouncedSearchText, searchText])

  const { data: currentUserFull, isLoading: IsFetchingCurrentUserFull } = useCurrentUserFull()
  const { data: currentUser, isLoading: IsFetchingCurrentUser, refetch: refetchCurrentUser } = useCurrentUser()
  const currentUserRole = currentUser?.role || null
  const currentUserId = currentUser?.id || 0
  const canAdminister = checkIfUserHasRequiredRole('admin', currentUserRole || 'user')

  const userAttrs = {
    orgIds: selectedGlobalOrgIds,
    sortModel: datagridState.sorting.sortModel || [],
    expressions: datagridState.filter?.filterModel ? turnDatagridFilterIntoExpressions(datagridState.filter?.filterModel) : [],
    offset: paginationModel.page * paginationModel.pageSize,
    limit: paginationModel.pageSize,
    searchText: debouncedSearchText || undefined,
    shouldShowInternalUsers: currentUser?.isInternal ?? false, // Include internal users if current user is internal
  }
  const shouldEnableUsersApi = selectedGlobalOrgIds?.length > 0
  const { data, isLoading: isFetchingUsers, refetch: refetchUsers } = useUsers(userAttrs, shouldEnableUsersApi)

  const handleClearViews = () => {
    setDatagridState(USERS_DATAGRID_DEFAULT_STATE)
    setCurrentSavedView(null)
  }

  const { mutate: handleCreateNewUser, isPending: isCreatingUser } = useCreateNewUser({
    onSuccess: () => {
      refetchUsersData()
      setUserFormValues(USER_FORM_DEFAULT)
    },
  })

  const { mutate: handleUpdateUser, isPending: isUpdatingUser } = useUpdateUser({
    onSuccess: () => {
      refetchUsersData()
      setUserFormValues(USER_FORM_DEFAULT)
    },
  })

  const { mutate: handleDeleteUser, isPending: isDeletingUser } = useDeleteUser({
    onSuccess: () => {
      refetchUsersData()
      setUserDeleteValues(USER_DELETE_DEFAULT)
    },
  })

  const { mutate: handleInviteUser, isPending: isInvitingUser } = useInviteUser({
    onSuccess: () => {
      refetchUsersData()
      setInviteUserFormValues(INVITE_USER_FORM_DEFAULT)
    },
  })

  const [userFormValues, setUserFormValues] = useAtom(userFormValuesState)
  const [userDeleteValues, setUserDeleteValues] = useAtom(userDeleteValuesState)
  const [inviteUserFormValues, setInviteUserFormValues] = useAtom(inviteUserFormValuesState)

  const isLoading =
    isFetchingUsers ||
    IsFetchingCurrentUser ||
    IsFetchingCurrentUserFull ||
    isCreatingUser ||
    isUpdatingUser ||
    isDeletingUser ||
    isInvitingUser

  const savedViews = currentUserFull?.savedViews?.filter((view) => view.datagridId === USERS_DATAGRID_STORAGE_KEY) || []

  const refetchUsersData = async () => {
    refetchUsers()
    refetchCurrentUser()
  }

  const handleOpenUserModal = useCallback(() => {
    setUserFormValues({ ...USER_FORM_DEFAULT, flow: ModalFlow.Create })
  }, [setUserFormValues])

  const handleOpenInviteUserModal = useCallback(() => {
    setInviteUserFormValues({ ...INVITE_USER_FORM_DEFAULT, flow: ModalFlow.Create })
  }, [setInviteUserFormValues])

  const handleClickEditUser = useCallback(
    (user: User) => {
      setUserFormValues(turnUserIntoFormValues(user, ModalFlow.Update))
    },
    [setUserFormValues]
  )

  const handleClickDeleteUser = useCallback(
    (user: User) => {
      setUserDeleteValues({
        userId: user.id,
        userDisplayName: user.displayName || `${user.firstName} ${user.lastName}`,
        flow: 'Delete',
      })
    },
    [setUserDeleteValues]
  )

  const renderEditActions = useCallback(
    (params: GridRenderCellParams<User>) => {
      const user: User = params.row
      return (
        <DatagridEditActions
          onEdit={() => handleClickEditUser(user)}
          onDelete={() => handleClickDeleteUser(user)}
          shouldShowEditButton={canAdminister}
          shouldShowDeleteButton={canAdminister}
          isDisabled={isLoading}
          editButtonAriaLabel='update user'
          deleteButtonAriaLabel='delete user'
        />
      )
    },
    [canAdminister, handleClickEditUser, handleClickDeleteUser, isLoading]
  )

  const renderOrganizations = (params: GridRenderCellParams<User>) => {
    const user: User = params.row
    if (!user.organizations || user.organizations.length === 0) {
      return null
    }
    return <OrganizationChips organizations={user.organizations} maxToRender={3} />
  }

  const renderUserChip = (params: GridRenderCellParams<User>) => {
    const user: User = params.row
    return <UserChips users={[user]} />
  }

  const columns = useMemo<GridColDef[]>(() => {
    const shouldRenderEditActionsColumn = canAdminister
    const cols: GridColDef[] = [
      {
        field: 'editActions',
        headerName: 'Edit',
        sortable: false,
        cellClassName: 'centeredCell',
        filterable: false,
        renderCell: (params: GridRenderCellParams<User>) => renderEditActions(params),
      },
      {
        field: 'user.id',
        headerName: 'ID',
        type: 'number',
        filterOperators: novaNumberFilterOperator,
        valueGetter: (_value, row: User) => row.id,
      },
      {
        field: 'view',
        sortable: false,
        filterable: false,
        headerName: 'View',
        type: 'string',
        renderCell: (params: GridRenderCellParams<User>) => renderUserChip(params),
        valueGetter: (_value, row: User) => getUserDisplayName(row),
      },
      {
        field: 'user.firstName',
        headerName: 'First Name',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: User) => row.firstName,
      },
      {
        field: 'user.lastName',
        headerName: 'Last Name',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: User) => row.lastName,
      },
      {
        field: 'user.displayName',
        headerName: 'Display Name',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: User) => row.displayName || '',
      },
      {
        field: 'user.email',
        headerName: 'Email',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: User) => row.email,
      },
      {
        field: 'user.phoneNumber',
        headerName: 'Phone',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: User) => row.phoneNumber || '',
      },
      {
        field: 'user.jobTitle',
        headerName: 'Job Title',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: User) => row.jobTitle || '',
      },
      {
        field: 'user.availabilityStatus',
        headerName: 'Status',
        type: 'singleSelect',
        valueOptions: userAvailabilityStatuses.filter((status) => status !== null),
        valueGetter: (_value, row: User) => row.availabilityStatus || '',
      },
      {
        field: 'user.role',
        headerName: 'Role',
        type: 'singleSelect',
        valueOptions: userRoles.filter((role) => role !== null),
        valueGetter: (_value, row: User) => row.role || '',
      },
      {
        field: 'user.isInternal',
        headerName: 'Internal',
        type: 'boolean',
        valueGetter: (_value, row: User) => row.isInternal,
      },
      {
        field: 'organization.title',
        headerName: 'Organizations',
        type: 'string',
        sortable: false,
        filterOperators: novaStringFilterOperator,
        renderCell: (params: GridRenderCellParams<User>) => renderOrganizations(params),
        valueGetter: (_value, row: User) => row.organizations?.map((org) => org.title).join(', ') || '',
      },
    ]

    // Filter columns based on permissions
    let filteredCols = cols

    if (!shouldRenderEditActionsColumn) {
      filteredCols = filteredCols.filter((col) => col.field !== 'editActions')
    }

    // Only show isInternal column to internal users
    if (!currentUser?.isInternal) {
      filteredCols = filteredCols.filter((col) => col.field !== 'user.isInternal')
    }

    return filteredCols
  }, [canAdminister, renderEditActions, currentUser?.isInternal])

  return (
    <Paper sx={{ height: `${height - 148 - 48 - 48}px`, marginLeft: 1, marginRight: 1, marginBottom: 1, borderRadius: 2 }}>
      <CustomDatagrid
        data={data?.users || []}
        totalCount={data?.totalCount || 0}
        columns={columns}
        datagridState={datagridState}
        setDatagridState={setDatagridState}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        isLoading={isLoading}
        onRefresh={refetchUsersData}
        onAddButtonClick={handleOpenUserModal} // Fallback if dropdown not available
        addButtonTitle='Add User'
        addButtonDropdownOptions={[
          {
            label: 'Create User',
            onClick: handleOpenUserModal,
          },
          {
            label: 'Invite User',
            onClick: handleOpenInviteUserModal,
          },
        ]}
        savedViews={savedViews}
        currentSavedView={currentSavedView}
        setCurrentSavedView={setCurrentSavedView}
        handleClearViews={handleClearViews}
        datagridStorageKey={USERS_DATAGRID_STORAGE_KEY}
        currentUserId={currentUserId}
        shouldRenderAddButton={canAdminister}
        shouldRenderQuickSearch
        searchText={searchText}
        onSearchTextChange={setSearchText}
      >
        <UserModal
          isLoading={isLoading}
          initialFormValues={userFormValues}
          handleCloseUserModal={() => setUserFormValues(USER_FORM_DEFAULT)}
          handleCreateNewUser={handleCreateNewUser}
          handleUpdateUser={handleUpdateUser}
          selectedOrgIds={selectedGlobalOrgIds}
          currentUserRole={currentUserRole}
        />
        <InviteUserModal
          isLoading={isLoading}
          initialFormValues={inviteUserFormValues}
          handleCloseInviteUserModal={() => setInviteUserFormValues(INVITE_USER_FORM_DEFAULT)}
          handleInviteUser={handleInviteUser}
          selectedOrgIds={selectedGlobalOrgIds}
        />
        <UserModalDelete
          flow={userDeleteValues.flow}
          userDisplayName={userDeleteValues.userDisplayName}
          userId={userDeleteValues.userId}
          isLoading={isLoading}
          handleCloseUserModalDelete={() => setUserDeleteValues(USER_DELETE_DEFAULT)}
          handleDeleteUser={handleDeleteUser}
        />
      </CustomDatagrid>
    </Paper>
  )
}
