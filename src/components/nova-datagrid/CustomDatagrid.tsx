import { Dispatch, SetStateAction, ReactNode, useMemo } from 'react'
import {
  DataGrid,
  GridColDef,
  GridFilterModel,
  GridSortModel,
  GridColumnVisibilityModel,
  GridDensity,
  GridToolbarProps,
} from '@mui/x-data-grid'

import CustomToolbar from './CustomToolbar'
import { DatagridState, DatagridPaginationModel, SavedViewFormSchema } from '@/types'
import { cellValueCenteringStyles, DATAGRID_PAGE_SIZE_OPTIONS, SAVED_VIEW_FORM_DEFAULT } from '@/constants'

// Stable toolbar wrapper that forwards all props (including slotProps.toolbar) to our CustomToolbar
const ToolbarSlot: React.FC<GridToolbarProps & Record<string, any>> = (props) => {
  return <CustomToolbar {...(props as any)} />
}

interface CustomDatagridProps<TData = any> {
  data: TData[]
  totalCount: number
  columns: GridColDef[]
  datagridState: DatagridState
  setDatagridState: Dispatch<SetStateAction<DatagridState>>
  paginationModel: DatagridPaginationModel
  setPaginationModel: (_newPaginationModel: DatagridPaginationModel) => void
  isLoading: boolean
  onRefresh: () => void
  onAddButtonClick: () => void
  addButtonTitle: string
  addButtonDropdownOptions?: Array<{
    label: string
    onClick: () => void
  }>
  savedViews: SavedViewFormSchema[]
  currentSavedView: string | null
  setCurrentSavedView: (_nextViewTitle: string | null) => void
  handleClearViews: () => void
  datagridStorageKey: string
  currentUserId: number
  shouldRenderRefreshButton?: boolean
  shouldRenderAddButton?: boolean
  shouldRenderViewsButton?: boolean
  shouldRenderFiltersButton?: boolean
  shouldRenderSettingsButton?: boolean
  shouldRenderExportButton?: boolean
  shouldRenderColumnsButton?: boolean
  shouldRenderQuickSearch?: boolean
  enableServerSideOperations?: boolean
  getRowId?: (_row: TData) => string | number
  autosizeOptions?: {
    includeOutliers?: boolean
    includeHeaders?: boolean
  }
  children?: ReactNode
  searchText?: string
  onSearchTextChange?: (_searchText: string) => void
}

export const CustomDatagrid = <TData,>({
  data,
  totalCount,
  columns,
  datagridState,
  setDatagridState,
  paginationModel,
  setPaginationModel,
  isLoading,
  onRefresh,
  onAddButtonClick,
  addButtonTitle,
  addButtonDropdownOptions,
  savedViews,
  currentSavedView,
  setCurrentSavedView,
  handleClearViews,
  datagridStorageKey,
  currentUserId,
  shouldRenderRefreshButton = true,
  shouldRenderAddButton = true,
  shouldRenderViewsButton = true,
  shouldRenderFiltersButton = true,
  shouldRenderSettingsButton = true,
  shouldRenderExportButton = true,
  shouldRenderColumnsButton = true,
  shouldRenderQuickSearch = false,
  enableServerSideOperations = true,
  getRowId,
  autosizeOptions,
  children,
  searchText = '',
  onSearchTextChange,
}: CustomDatagridProps<TData>) => {
  const savedViewFormDefaultValues: SavedViewFormSchema = {
    ...SAVED_VIEW_FORM_DEFAULT,
    datagridId: datagridStorageKey,
    userId: currentUserId,
  }

  const columnsWithDimensions = useMemo(() => {
    const dimensions = datagridState.columns.dimensions || {}
    return columns.map((col) => ({
      ...col,
      width: dimensions[col.field]?.width || col.width,
    }))
  }, [columns, datagridState.columns.dimensions])

  // Stable toolbar component reference; pass dynamic values via slotProps
  const toolbarSlotProps = {
    savedViewFormDefaultValues,
    isLoading,
    datagridState,
    savedViews,
    currentSavedView,
    setCurrentSavedView,
    setDatagridState,
    onRefresh,
    onAddButtonClick,
    addButtonTitle,
    addButtonDropdownOptions,
    shouldShowAddButton: shouldRenderAddButton,
    shouldShowRefreshButton: shouldRenderRefreshButton,
    shouldShowViewsButton: shouldRenderViewsButton,
    shouldShowFiltersButton: shouldRenderFiltersButton,
    shouldShowSettingsButton: shouldRenderSettingsButton,
    shouldShowExportButton: shouldRenderExportButton,
    shouldShowColumnsButton: shouldRenderColumnsButton,
    shouldShowQuickSearch: shouldRenderQuickSearch,
    handleClearViews,
    userId: currentUserId,
    searchText,
    onSearchTextChange: (text: string) => {
      if (onSearchTextChange) onSearchTextChange(text)
    },
  }

  return (
    <>
      <DataGrid
        sx={{
          ...cellValueCenteringStyles,
          borderRadius: 2,
          backgroundColor: 'transparent',
          border: 'none',
          '& .MuiDataGrid-main': {
            border: 'none',
          },
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: 'background.paper',
          },
          '& .MuiDataGrid-columnHeader': {
            backgroundColor: 'background.paper',
          },
          '& .MuiDataGrid-columnHeaderTitleContainer': {
            backgroundColor: 'background.paper',
          },
          '& .MuiDataGrid-columnHeaderTitle, & .MuiDataGrid-columnHeaderTitle > *': (theme) => ({
            fontWeight: `${theme.typography.fontWeightBold} !important`,
            fontFamily: theme.typography.fontFamily,
            letterSpacing: 'normal',
          }),
        }}
        slots={{ toolbar: ToolbarSlot }}
        slotProps={{ toolbar: toolbarSlotProps as any }}
        showToolbar
        columns={columnsWithDimensions}
        rows={data}
        disableRowSelectionOnClick
        columnVisibilityModel={datagridState.columns.columnVisibilityModel}
        onColumnVisibilityModelChange={(newModel: GridColumnVisibilityModel) => {
          setDatagridState((prev: DatagridState) => ({
            ...prev,
            columns: { ...prev.columns, columnVisibilityModel: newModel },
          }))
        }}
        sortModel={datagridState.sorting.sortModel}
        onSortModelChange={(newSortModel: GridSortModel) => {
          setDatagridState((prev) => ({
            ...prev,
            sorting: { ...prev.sorting, sortModel: newSortModel },
          }))
        }}
        filterModel={datagridState.filter.filterModel}
        onFilterModelChange={(newFilterModel: GridFilterModel) => {
          setDatagridState((prev) => ({
            ...prev,
            filter: { ...prev.filter, filterModel: newFilterModel },
          }))
        }}
        density={datagridState.density as GridDensity}
        onDensityChange={(newDensity: GridDensity) => {
          setDatagridState((prev) => ({
            ...prev,
            density: newDensity,
          }))
        }}
        showCellVerticalBorder={datagridState.showCellBorders}
        showColumnVerticalBorder={datagridState.showColumnBorders}
        onColumnResize={(params) => {
          setDatagridState((prev) => ({
            ...prev,
            columns: {
              ...prev.columns,
              dimensions: {
                ...prev.columns.dimensions,
                [params.colDef.field]: { width: params.width },
              },
            },
          }))
        }}
        sortingMode={enableServerSideOperations ? 'server' : 'client'}
        filterMode={enableServerSideOperations ? 'server' : 'client'}
        rowCount={totalCount}
        loading={isLoading}
        pageSizeOptions={DATAGRID_PAGE_SIZE_OPTIONS}
        paginationMode={enableServerSideOperations ? 'server' : 'client'}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        getRowId={getRowId}
        autosizeOptions={autosizeOptions}
      />
      {children}
    </>
  )
}
