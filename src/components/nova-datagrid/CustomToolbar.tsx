import { Dispatch, SetStateAction, useRef, useState } from 'react'
import { Toolbar, ToolbarButton, ColumnsPanelTrigger, FilterPanelTrigger, ExportCsv, ExportPrint } from '@mui/x-data-grid'
import Tooltip from '@mui/material/Tooltip'
import Menu from '@mui/material/Menu'
import Badge from '@mui/material/Badge'
import ViewColumnIcon from '@mui/icons-material/ViewColumnOutlined'
import FilterListIcon from '@mui/icons-material/FilterListOutlined'
import SettingsIcon from '@mui/icons-material/SettingsOutlined'
import FileDownloadIcon from '@mui/icons-material/FileDownloadOutlined'
import StyleOutlinedIcon from '@mui/icons-material/StyleOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined'
import RefreshIcon from '@mui/icons-material/RefreshOutlined'
import AddIcon from '@mui/icons-material/AddOutlined'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDownOutlined'
import CheckIcon from '@mui/icons-material/CheckOutlined'
import MenuItem from '@mui/material/MenuItem'
import Divider from '@mui/material/Divider'
import { IconButton, ListItemIcon, ListItemText, Stack, Typography } from '@mui/material'
import {
  CreateSavedViewDto,
  DatagridState,
  DeleteSavedViewDto,
  SavedViewFormSchema,
  ModalFlow,
  UpdateSavedViewDto,
} from '@/types'
import { SavedViewModal } from '../modals/saved-view/SavedViewModal'
import { useCreateSavedView, useDeleteSavedView, useUpdateSavedView } from '@/apis'
import { DeleteModal } from '../modals/DeleteModal'
import { DATAGRID_SAVED_VIEWS_MENU_HEIGHT, DATAGRID_DENISTY_OPTIONS } from '@/constants'
import CustomToolbarQuickSearch from './CustomToolbarQuickSearch'

type ToolbarProps = {
  datagridState: DatagridState
  savedViews: SavedViewFormSchema[]
  currentSavedView: string | null
  setCurrentSavedView: (_nextViewTitle: string | null) => void
  setDatagridState: Dispatch<SetStateAction<DatagridState>>
  onRefresh: () => void
  onAddButtonClick: () => void
  addButtonTitle: string
  shouldShowAddButton: boolean
  shouldShowRefreshButton: boolean
  shouldShowColumnsButton: boolean
  shouldShowViewsButton: boolean
  shouldShowFiltersButton: boolean
  shouldShowSettingsButton: boolean
  shouldShowExportButton: boolean
  shouldShowQuickSearch: boolean
  handleClearViews: () => void
  isLoading: boolean
  savedViewFormDefaultValues: SavedViewFormSchema
  userId: number
  searchText: string
  onSearchTextChange: (_searchText: string) => void
  addButtonDropdownOptions?: Array<{
    label: string
    onClick: () => void
  }>
}

export default function CustomToolbar(props: ToolbarProps) {
  const {
    datagridState,
    savedViews,
    currentSavedView,
    setCurrentSavedView,
    setDatagridState,
    onRefresh,
    onAddButtonClick,
    addButtonTitle,
    shouldShowAddButton,
    shouldShowRefreshButton,
    shouldShowFiltersButton,
    shouldShowViewsButton,
    shouldShowSettingsButton,
    shouldShowExportButton,
    shouldShowColumnsButton,
    shouldShowQuickSearch,
    handleClearViews,
    isLoading,
    savedViewFormDefaultValues,
    userId,
    searchText,
    onSearchTextChange,
    addButtonDropdownOptions,
  } = props
  const [exportMenuOpen, setExportMenuOpen] = useState(false)
  const exportMenuTriggerRef = useRef<HTMLButtonElement>(null)
  const [datagridSettingsMenuOpen, setSettingsMenuOpen] = useState(false)
  const [datagridViewsMenuOpen, setViewsMenuOpen] = useState(false)
  const [addButtonMenuOpen, setAddButtonMenuOpen] = useState(false)
  const datagridStateMenuTriggerRef = useRef<HTMLButtonElement>(null)
  const addButtonMenuTriggerRef = useRef<HTMLButtonElement>(null)
  const [saveViewFormValues, setSaveViewFormValues] = useState<SavedViewFormSchema>(savedViewFormDefaultValues)
  const [savedViewToDelete, setSaveViewToDelete] = useState<DeleteSavedViewDto | null>(null)

  const { mutate: handleCreateSavedView, isPending: isCreatingSavedView } = useCreateSavedView({
    onSuccess: () => {
      setCurrentSavedView(saveViewFormValues.title)
      setSaveViewFormValues(savedViewFormDefaultValues)
    },
  })
  const { mutate: handleUpdateSavedView, isPending: isUpdatingSavedView } = useUpdateSavedView({
    onSuccess: () => {
      setCurrentSavedView(saveViewFormValues.title)
      setSaveViewFormValues(savedViewFormDefaultValues)
    },
  })
  const { mutate: handleDeleteSavedView, isPending: isDeletingSavedView } = useDeleteSavedView({
    onSuccess: () => {
      setCurrentSavedView(null)
      setSaveViewToDelete(null)
    },
  })

  const isDoingWork = isLoading || isCreatingSavedView || isUpdatingSavedView || isDeletingSavedView

  const handleCreateSavedViewAndSetIt = (payload: CreateSavedViewDto) => {
    setSaveViewFormValues({ ...saveViewFormValues, title: payload.title })
    handleCreateSavedView(payload)
  }

  const handleUpdateSavedViewAndSetIt = (payload: UpdateSavedViewDto) => {
    setSaveViewFormValues({ ...saveViewFormValues, title: payload.title, oldTitle: payload.oldTitle })
    handleUpdateSavedView(payload)
  }

  const handleCloseSavedViewModal = () => {
    if (!isDoingWork) {
      setSaveViewFormValues(savedViewFormDefaultValues)
    }
  }

  const handleOpenCreateSavedViewModal = () => {
    setSaveViewFormValues({ ...savedViewFormDefaultValues, flow: ModalFlow.Create })
  }

  const handleOpenUpdateSavedViewModal = (viewTitle: string) => {
    const viewToUpdate = savedViews.find((view) => view.title === viewTitle)
    if (viewToUpdate) {
      setSaveViewFormValues({
        ...viewToUpdate,
        userId: savedViewFormDefaultValues.userId,
        oldTitle: viewTitle,
        state: datagridState,
        flow: ModalFlow.Update,
      })
    }
  }

  const renderSavedViews = () => {
    if (!shouldShowViewsButton) {
      return null
    }

    return (
      <>
        <Tooltip title='Saved Views'>
          <ToolbarButton
            ref={datagridStateMenuTriggerRef}
            id='datagridState-menu-trigger-views'
            aria-controls='datagridState-menu-views'
            aria-haspopup='true'
            aria-expanded={datagridViewsMenuOpen ? 'true' : undefined}
            onClick={() => setViewsMenuOpen(true)}
          >
            <StyleOutlinedIcon fontSize='small' sx={{ ml: 'auto' }} />
          </ToolbarButton>
        </Tooltip>
        {currentSavedView ? (
          <Typography sx={{ marginLeft: 1, alignContent: 'center', fontWeight: 'bold' }}>{currentSavedView}</Typography>
        ) : null}
        <Menu
          id='datagridState-menu-views'
          anchorEl={datagridStateMenuTriggerRef.current}
          open={datagridViewsMenuOpen}
          onClose={() => setViewsMenuOpen(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{
            paper: {
              style: {
                maxHeight: DATAGRID_SAVED_VIEWS_MENU_HEIGHT * 4.5,
              },
            },
            list: {
              'aria-labelledby': 'datagridState-menu-trigger-views',
            },
          }}
        >
          <MenuItem
            onClick={() => {
              handleOpenCreateSavedViewModal()
              setViewsMenuOpen(false)
            }}
          >
            <ListItemText>Save Current View</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleClearViews()
              setViewsMenuOpen(false)
            }}
          >
            <ListItemText>Clear View</ListItemText>
          </MenuItem>
          <Divider />
          {savedViews.map((option) => (
            <MenuItem
              key={option.title}
              onClick={() => {
                const savedView = savedViews.find((view) => view.title === option.title && view.datagridId === option.datagridId)
                if (savedView?.state) {
                  setDatagridState(savedView.state as DatagridState)
                }
                setCurrentSavedView(option.title)
                setViewsMenuOpen(false)
              }}
            >
              <ListItemText>{option.title}</ListItemText>
              <IconButton
                edge='end'
                size='small'
                aria-label='edit'
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation()
                  handleOpenUpdateSavedViewModal(option.title)
                  setViewsMenuOpen(false)
                }}
              >
                <EditOutlinedIcon fontSize='small' />
              </IconButton>
              <IconButton
                edge='end'
                size='small'
                aria-label='delete'
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation()
                  setSaveViewToDelete({
                    title: option.title,
                    datagridId: option.datagridId,
                    userId: savedViewFormDefaultValues.userId,
                  })
                  setViewsMenuOpen(false)
                }}
              >
                <DeleteOutlineIcon fontSize='small' />
              </IconButton>
            </MenuItem>
          ))}
        </Menu>
      </>
    )
  }

  const renderQuickSearch = () => (
    <CustomToolbarQuickSearch
      shouldShowQuickSearch={shouldShowQuickSearch}
      searchText={searchText}
      onSearchTextChange={onSearchTextChange}
    />
  )

  const renderAddButton = () => {
    if (!shouldShowAddButton) {
      return null
    }
    if (addButtonDropdownOptions?.length) {
      return (
        <>
          <Tooltip title={addButtonTitle}>
            <ToolbarButton
              ref={addButtonMenuTriggerRef}
              id='add-button-menu-trigger'
              aria-controls='add-button-menu'
              aria-haspopup='true'
              aria-expanded={addButtonMenuOpen ? 'true' : undefined}
              onClick={() => setAddButtonMenuOpen(true)}
              style={{
                borderRadius: 8,
                padding: '6px',
                minWidth: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <AddIcon fontSize='small' />
              <ArrowDropDownIcon fontSize='small' />
            </ToolbarButton>
          </Tooltip>
          <Menu
            id='add-button-menu'
            anchorEl={addButtonMenuTriggerRef.current}
            open={addButtonMenuOpen}
            onClose={() => setAddButtonMenuOpen(false)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            slotProps={{
              list: {
                'aria-labelledby': 'add-button-menu-trigger',
              },
            }}
          >
            {addButtonDropdownOptions.map((option, index) => (
              <MenuItem
                key={index}
                onClick={() => {
                  option.onClick()
                  setAddButtonMenuOpen(false)
                }}
              >
                {option.label}
              </MenuItem>
            ))}
          </Menu>
        </>
      )
    }
    return (
      <Tooltip title={addButtonTitle}>
        <ToolbarButton aria-describedby='new-panel' onClick={onAddButtonClick}>
          <AddIcon fontSize='small' />
        </ToolbarButton>
      </Tooltip>
    )
  }

  return (
    <>
      <Toolbar>
        <Stack direction='row' flex={1}>
          {shouldShowRefreshButton ? (
            <>
              <Tooltip title='Refresh'>
                <ToolbarButton aria-describedby='new-panel' onClick={onRefresh}>
                  <RefreshIcon fontSize='small' />
                </ToolbarButton>
              </Tooltip>
              <Divider orientation='vertical' variant='middle' flexItem sx={{ mx: 0.5 }} />
            </>
          ) : null}
          {shouldShowExportButton ? (
            <>
              <Tooltip title='Export'>
                <ToolbarButton
                  ref={exportMenuTriggerRef}
                  id='export-menu-trigger'
                  aria-controls='export-menu'
                  aria-haspopup='true'
                  aria-expanded={exportMenuOpen ? 'true' : undefined}
                  onClick={() => setExportMenuOpen(true)}
                >
                  <FileDownloadIcon fontSize='small' />
                </ToolbarButton>
              </Tooltip>
              <Menu
                id='export-menu'
                anchorEl={exportMenuTriggerRef.current}
                open={exportMenuOpen}
                onClose={() => setExportMenuOpen(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                slotProps={{
                  list: {
                    'aria-labelledby': 'export-menu-trigger',
                  },
                }}
              >
                <ExportPrint render={<MenuItem />} onClick={() => setExportMenuOpen(false)}>
                  Print
                </ExportPrint>
                <ExportCsv render={<MenuItem />} onClick={() => setExportMenuOpen(false)}>
                  Download as CSV
                </ExportCsv>
              </Menu>
              <Divider orientation='vertical' variant='middle' flexItem sx={{ mx: 0.5 }} />
            </>
          ) : null}
          {shouldShowColumnsButton ? (
            <Tooltip title='Columns'>
              <ColumnsPanelTrigger render={<ToolbarButton />}>
                <ViewColumnIcon fontSize='small' />
              </ColumnsPanelTrigger>
            </Tooltip>
          ) : null}
          {shouldShowSettingsButton ? (
            <>
              <Tooltip title='Settings'>
                <ToolbarButton
                  ref={datagridStateMenuTriggerRef}
                  id='datagridState-menu-trigger'
                  aria-controls='datagridState-menu'
                  aria-haspopup='true'
                  aria-expanded={datagridSettingsMenuOpen ? 'true' : undefined}
                  onClick={() => setSettingsMenuOpen(true)}
                >
                  <SettingsIcon fontSize='small' sx={{ ml: 'auto' }} />
                </ToolbarButton>
              </Tooltip>
              <Menu
                id='datagridState-menu'
                anchorEl={datagridStateMenuTriggerRef.current}
                open={datagridSettingsMenuOpen}
                onClose={() => setSettingsMenuOpen(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                slotProps={{
                  list: {
                    'aria-labelledby': 'datagridState-menu-trigger',
                  },
                }}
              >
                {DATAGRID_DENISTY_OPTIONS.map((option) => (
                  <MenuItem
                    key={option.value}
                    onClick={() =>
                      setDatagridState((currentSettings) => ({
                        ...currentSettings,
                        density: option.value,
                      }))
                    }
                  >
                    <ListItemIcon>{datagridState.density === option.value && <CheckIcon fontSize='small' />}</ListItemIcon>
                    <ListItemText>{option.label}</ListItemText>
                  </MenuItem>
                ))}
                <Divider />
                <MenuItem
                  onClick={() =>
                    setDatagridState((currentSettings) => ({
                      ...currentSettings,
                      showColumnBorders: !currentSettings.showColumnBorders,
                    }))
                  }
                >
                  <ListItemIcon>{datagridState.showColumnBorders && <CheckIcon fontSize='small' />}</ListItemIcon>
                  <ListItemText>Show column borders</ListItemText>
                </MenuItem>
                <MenuItem
                  onClick={() =>
                    setDatagridState((currentSettings) => ({
                      ...currentSettings,
                      showCellBorders: !currentSettings.showCellBorders,
                    }))
                  }
                >
                  <ListItemIcon>{datagridState.showCellBorders && <CheckIcon fontSize='small' />}</ListItemIcon>
                  <ListItemText>Show cell borders</ListItemText>
                </MenuItem>
              </Menu>
              <Divider orientation='vertical' variant='middle' flexItem sx={{ mx: 0.5 }} />
            </>
          ) : null}
          {shouldShowFiltersButton ? (
            <Tooltip title='Filters'>
              <FilterPanelTrigger
                render={(props, state) => (
                  <ToolbarButton {...props} color='default'>
                    <Badge badgeContent={state.filterCount} color='primary' variant='dot'>
                      <FilterListIcon fontSize='small' />
                    </Badge>
                  </ToolbarButton>
                )}
              />
            </Tooltip>
          ) : null}
          {renderSavedViews()}
          {renderQuickSearch()}
        </Stack>
        {renderAddButton()}
      </Toolbar>
      <SavedViewModal
        isLoading={isDoingWork}
        initialFormValues={{ ...saveViewFormValues, state: datagridState }}
        helperText={
          saveViewFormValues.flow === ModalFlow.Update
            ? 'The data grid state will be saved, you can also update the title.'
            : undefined
        }
        handleCloseSavedViewModal={handleCloseSavedViewModal}
        handleCreateNewSavedView={handleCreateSavedViewAndSetIt}
        handleUpdateSavedView={handleUpdateSavedViewAndSetIt}
        userId={userId}
      />
      <DeleteModal
        isLoading={isDoingWork}
        title='Delete saved view'
        helperText={`Delete ${savedViewToDelete?.title || 'unknown'} saved view`}
        isOpen={Boolean(savedViewToDelete)}
        handleSubmit={() => {
          if (savedViewToDelete) {
            handleDeleteSavedView(savedViewToDelete)
          }
        }}
        handleClose={() => setSaveViewToDelete(null)}
      />
    </>
  )
}
