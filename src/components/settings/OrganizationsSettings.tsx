'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Paper } from '@mui/material'
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid'
import { Link as MuiLink } from '@mui/material'
import prependHttp from 'prepend-http'
import { useWindowSize } from '@react-hook/window-size'
import { useAtom, useAtomValue } from 'jotai'
import { selectedGlobalOrganizationIdsState, organizationDeleteValuesState, organizationFormValuesState } from '@/state'
import { DatagridState, DatagridPaginationModel, Organization, ModalFlow } from '@/types'
import {
  useCurrentUser,
  useCurrentUserFull,
  useOrganizations,
  useCreateNewOrganization,
  useDeleteOrganization,
  useUpdateOrganization,
} from '@/apis'
import { useDebounce } from '@/hooks'
import {
  ORGANIZATIONS_DATAGRID_STORAGE_KEY,
  ORGANIZATIONS_DATAGRID_DEFAULT_STATE,
  DEFAULT_DATAGRID_PAGINATION,
  ORGANIZATION_DELETE_DEFAULT,
  ORGANIZATION_FORM_DEFAULT,
  organizationStatuses,
} from '@/constants'
import {
  loadDatagridCurrentSavedView,
  loadDatagridState,
  persistDatagridCurrentSavedView,
  persistDatagridState,
  turnDatagridFilterIntoExpressions,
  novaNumberFilterOperator,
  novaStringFilterOperator,
  turnOrganizationIntoFormValues,
  checkIfUserHasRequiredRole,
} from '@/utils'
import { OrganizationModalDelete } from '@/components/organizations/OrganizationModalDelete'
import { OrganizationModal } from '@/components/organizations/OrganizationModal'
import { CustomDatagrid } from '@/components/nova-datagrid'
import { OrganizationChips } from '@/components/button'
import { DatagridEditActions } from '@/components/nova-datagrid/DatagridEditActions'

export const OrganizationsSettings = () => {
  const [, height] = useWindowSize()
  const selectedGlobalOrgIds = useAtomValue(selectedGlobalOrganizationIdsState)

  const initialDatagridState = loadDatagridState(ORGANIZATIONS_DATAGRID_STORAGE_KEY, ORGANIZATIONS_DATAGRID_DEFAULT_STATE)
  const [datagridState, setDatagridState] = useState<DatagridState>(initialDatagridState)
  const initialDatagridCurrentView = loadDatagridCurrentSavedView(ORGANIZATIONS_DATAGRID_STORAGE_KEY)
  const [currentSavedView, setCurrentSavedView] = useState<string | null>(initialDatagridCurrentView)

  useEffect(() => {
    persistDatagridState(ORGANIZATIONS_DATAGRID_STORAGE_KEY, datagridState)
  }, [datagridState])

  useEffect(() => {
    persistDatagridCurrentSavedView(ORGANIZATIONS_DATAGRID_STORAGE_KEY, currentSavedView)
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

  const orgAttrs = {
    orgIds: selectedGlobalOrgIds,
    sortModel: datagridState.sorting.sortModel || [],
    expressions: datagridState.filter?.filterModel ? turnDatagridFilterIntoExpressions(datagridState.filter?.filterModel) : [],
    offset: paginationModel.page * paginationModel.pageSize,
    limit: paginationModel.pageSize,
    searchText: debouncedSearchText || undefined,
  }
  const shouldEnableOrganizationsApi = selectedGlobalOrgIds?.length > 0
  const {
    data,
    isLoading: isFetchingOrganizations,
    refetch: refetchOrgs,
  } = useOrganizations(orgAttrs, shouldEnableOrganizationsApi)

  const savedViews = currentUserFull?.savedViews?.filter((view) => view.datagridId === ORGANIZATIONS_DATAGRID_STORAGE_KEY) || []

  const refetchOrganizations = async () => {
    refetchOrgs()
    refetchCurrentUser()
  }

  const handleClearViews = () => {
    setDatagridState(ORGANIZATIONS_DATAGRID_DEFAULT_STATE)
    setCurrentSavedView(null)
  }

  const { mutate: handleCreateNewOrganization, isPending: isCreatingOrganization } = useCreateNewOrganization({
    onSuccess: () => {
      setOrganizationFormValues(ORGANIZATION_FORM_DEFAULT)
      refetchOrganizations()
    },
  })
  const { mutate: handleUpdateOrganization, isPending: isUpdatingOrganization } = useUpdateOrganization({
    onSuccess: () => {
      setOrganizationFormValues(ORGANIZATION_FORM_DEFAULT)
      refetchOrganizations()
    },
  })
  const { mutate: handleDeleteOrganization, isPending: isDeletingOrganization } = useDeleteOrganization({
    onSuccess: () => {
      setOrganizationDeleteValues(ORGANIZATION_DELETE_DEFAULT)
      refetchOrganizations()
    },
  })

  const [organizationFormValues, setOrganizationFormValues] = useAtom(organizationFormValuesState)
  const [organizationDeleteValues, setOrganizationDeleteValues] = useAtom(organizationDeleteValuesState)

  const isLoading =
    isFetchingOrganizations ||
    IsFetchingCurrentUser ||
    IsFetchingCurrentUserFull ||
    isCreatingOrganization ||
    isUpdatingOrganization ||
    isDeletingOrganization

  const handleCloseOrganizationModal = () => {
    if (!isLoading) {
      setOrganizationFormValues(ORGANIZATION_FORM_DEFAULT)
    }
  }

  const handleOpenOrganizationModal = () => {
    setOrganizationFormValues({ ...ORGANIZATION_FORM_DEFAULT, flow: ModalFlow.Create })
  }

  const handleCloseOrganizationModalDelete = () => {
    if (!isLoading) {
      setOrganizationDeleteValues(ORGANIZATION_DELETE_DEFAULT)
    }
  }

  const renderEditActions = useCallback(
    (params: GridRenderCellParams<Organization>) => {
      const organization = params.row as Organization

      return (
        <DatagridEditActions
          onEdit={() => {
            const formValues = turnOrganizationIntoFormValues(organization, ModalFlow.Update)
            setOrganizationFormValues(formValues)
          }}
          onDelete={() =>
            setOrganizationDeleteValues({
              orgId: organization.id,
              orgTitle: organization.title || '',
              flow: 'Delete',
            })
          }
          shouldShowEditButton={canAdminister}
          shouldShowDeleteButton={canAdminister}
          isDisabled={isLoading}
          editButtonAriaLabel='update organization'
          deleteButtonAriaLabel='delete organization'
        />
      )
    },
    [canAdminister, isLoading, setOrganizationFormValues, setOrganizationDeleteValues]
  )

  const renderClickableTitle = (params: GridRenderCellParams<Organization>) => {
    const organization: Organization = params.row
    return <OrganizationChips organizations={[organization]} />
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
        renderCell: (params: GridRenderCellParams<Organization>) => renderEditActions(params),
      },
      {
        field: 'organization.id',
        headerName: 'ID',
        type: 'number',
        filterOperators: novaNumberFilterOperator,
        valueGetter: (_value, row: Organization) => row.id,
      },
      {
        field: 'organization.title',
        headerName: 'Title',
        type: 'string',
        sortable: false,
        filterOperators: novaStringFilterOperator,
        renderCell: (params: GridRenderCellParams<Organization>) => renderClickableTitle(params),
        valueGetter: (_value, row: Organization) => row.title,
      },
      {
        field: 'organization.status',
        headerName: 'Status',
        type: 'singleSelect',
        valueOptions: organizationStatuses,
        valueGetter: (_value, row: Organization) => row.status || '',
      },
      {
        field: 'organization.websiteUrl',
        headerName: 'Website',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        renderCell: (params: GridRenderCellParams) => {
          const url = params.row.websiteUrl ? prependHttp(params.row.websiteUrl) : ''
          return (
            <MuiLink href={url} target='_blank'>
              {params.row.websiteUrl}
            </MuiLink>
          )
        },
        valueGetter: (_value, row: Organization) => row.websiteUrl || '',
      },
      {
        field: 'organization.hqPhoneNumber',
        headerName: 'Phone',
        align: 'center',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: Organization) => row.hqPhoneNumber || '',
      },
      {
        field: 'organization.notes',
        headerName: 'Notes',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: Organization) => row.notes || '',
      },
      {
        field: 'organization.description',
        headerName: 'Description',
        type: 'string',
        filterOperators: novaStringFilterOperator,
        valueGetter: (_value, row: Organization) => row.notes || '',
      },
      {
        field: 'organization.hqStreetAddressOne',
        headerName: 'Street Address One',
        filterOperators: novaStringFilterOperator,
        type: 'string',
        valueGetter: (_value, row: Organization) => row.hqStreetAddressOne || '',
      },
      {
        field: 'organization.hqStreetAddressTwo',
        headerName: 'Street Address Two',
        filterOperators: novaStringFilterOperator,
        type: 'string',
        valueGetter: (_value, row: Organization) => row.hqStreetAddressTwo || '',
      },
      {
        field: 'organization.hqCity',
        headerName: 'City',
        filterOperators: novaStringFilterOperator,
        type: 'string',
        valueGetter: (_value, row: Organization) => row.hqCity || '',
      },
      {
        field: 'organization.hqProvince',
        headerName: 'State',
        filterOperators: novaStringFilterOperator,
        type: 'string',
        valueGetter: (_value, row: Organization) => row.hqProvince || '',
      },
      {
        field: 'organization.hqZipCode',
        headerName: 'Zip Code',
        filterOperators: novaStringFilterOperator,
        type: 'string',
        valueGetter: (_value, row: Organization) => row.hqZipCode || '',
      },
      {
        field: 'organization.hqCountry',
        headerName: 'Country',
        filterOperators: novaStringFilterOperator,
        type: 'string',
        valueGetter: (_value, row: Organization) => row.hqCountry || '',
      },
    ]

    return shouldRenderEditActionsColumn ? cols : cols.slice(1)
  }, [canAdminister, renderEditActions])

  return (
    <Paper sx={{ height: `${height - 148 - 48 - 48}px`, marginLeft: 1, marginRight: 1, marginBottom: 1, borderRadius: 2 }}>
      <CustomDatagrid
        data={data?.organizations || []}
        totalCount={data?.totalCount || 0}
        columns={columns}
        datagridState={datagridState}
        setDatagridState={setDatagridState}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        isLoading={isLoading}
        onRefresh={refetchOrganizations}
        onAddButtonClick={handleOpenOrganizationModal}
        addButtonTitle='Add Organization'
        savedViews={savedViews}
        currentSavedView={currentSavedView}
        setCurrentSavedView={setCurrentSavedView}
        handleClearViews={handleClearViews}
        datagridStorageKey={ORGANIZATIONS_DATAGRID_STORAGE_KEY}
        currentUserId={currentUserId}
        shouldRenderAddButton={canAdminister}
        shouldRenderRefreshButton
        shouldRenderQuickSearch
        searchText={searchText}
        onSearchTextChange={setSearchText}
      >
        <OrganizationModal
          isLoading={isLoading}
          initialFormValues={organizationFormValues}
          handleCloseOrganizationModal={handleCloseOrganizationModal}
          handleUpdateOrganization={handleUpdateOrganization}
          handleCreateNewOrganization={handleCreateNewOrganization}
        />
        <OrganizationModalDelete
          flow={organizationDeleteValues.flow}
          isLoading={isLoading}
          handleCloseOrganizationModalDelete={handleCloseOrganizationModalDelete}
          handleDeleteOrganization={handleDeleteOrganization}
          organizationTitle={organizationDeleteValues.orgTitle}
          orgId={organizationDeleteValues.orgId}
        />
      </CustomDatagrid>
    </Paper>
  )
}
