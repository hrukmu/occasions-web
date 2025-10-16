import { FC, useEffect, useMemo, useRef, useState } from 'react'
import { useAtom, useAtomValue } from 'jotai'
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  Grid,
  List,
  ListItem,
  Popover,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDownOutlined'
import { useCurrentUserFull, useOrganizations } from '@/apis'
import { selectedGlobalOrganizationIdsState, selectedGlobalOrganizationsState } from '@/state'
import { Organization, OrganizationShort } from '@/types'
import { sortOrganizationsByTitle } from '@/utils'
import { localStorageOrgsKey } from '@/constants'
import { InactiveOrgs } from './InactiveOrgs'

export const OrganizationsGlobalFilter: FC = () => {
  const [anchorFilterOrganizations, setAnchorFilterOrganizations] = useState<null | HTMLElement>(null)
  const [selectedGlobalOrganizations, setSelectedGlobalOrganizations] = useAtom(selectedGlobalOrganizationsState)
  const [inactiveGlobalOrganizations, setInactiveGlobalOrganizations] = useState<OrganizationShort[]>([])
  const [checkedInactiveOrgs, setCheckedInactiveOrgs] = useState<{ [key: number]: boolean }>({})
  const [isGlobalOrganizationsApiEnabled, setIsGlobalOrganizationsApiEnabled] = useState(true)
  const selectedGlobalOrgIds = useAtomValue(selectedGlobalOrganizationIdsState)
  const [selectedItems, setSelectedItems] = useState<OrganizationShort[]>([])
  const hasInitialized = useRef(false)
  const { data: currentUser, isLoading: IsFetchingCurrentUser, isSuccess: isFetchCurrentUserSuccess } = useCurrentUserFull()
  const {
    data: allOrgsData,
    isLoading: IsFetchingOrganizations,
    isSuccess: isFetchOrganizationsSuccess,
  } = useOrganizations(
    {
      orgIds: currentUser?.organizations?.map((o) => o.id) || [],
      expressions: [],
      sortModel: [],
      offset: 0,
      limit: 10000,
    },
    isGlobalOrganizationsApiEnabled
  )

  // Memoize unsortedOrgs to prevent unnecessary re-renders
  const unsortedOrgs = useMemo(() => allOrgsData?.organizations || [], [allOrgsData?.organizations])

  // Memoize filtered organizations to prevent unnecessary re-renders
  const activeUnsortedOrgs = useMemo(() => unsortedOrgs.filter(({ status }) => status === 'Active'), [unsortedOrgs])
  const inactiveGlobalOrgs = useMemo(() => unsortedOrgs.filter(({ status }) => status === 'Inactive'), [unsortedOrgs])

  // Memoize allOrgs to prevent unnecessary re-renders
  const allOrgs = useMemo(() => sortOrganizationsByTitle(activeUnsortedOrgs), [activeUnsortedOrgs])

  const openFilterOrganizations = Boolean(anchorFilterOrganizations)
  const isLoading = IsFetchingCurrentUser || IsFetchingOrganizations
  const [filterText, setFilterText] = useState('')

  // Memoize filtered organizations to prevent unnecessary re-renders
  const filteredOrgs = useMemo(
    () => allOrgs.filter((org) => org.title?.toLowerCase().includes(filterText.toLowerCase())),
    [allOrgs, filterText]
  )

  useEffect(() => {
    // Only initialize once when data is first available
    if (isFetchCurrentUserSuccess && isFetchOrganizationsSuccess && !hasInitialized.current && allOrgs.length > 0) {
      hasInitialized.current = true
      setIsGlobalOrganizationsApiEnabled(false)
      const savedOrgsStr = localStorage.getItem(localStorageOrgsKey)
      const savedOrgs: Organization[] = savedOrgsStr ? JSON.parse(savedOrgsStr) || [] : []
      // if no orgs were saved, we'll set the orgs to be all user's orgs
      if (!savedOrgs.length) {
        setSelectedGlobalOrganizations(allOrgs)
        setSelectedItems(allOrgs)
      } else {
        // if user does not belong to some of the orgs, we will set the orgs to be all user's orgs
        const allOrgsIds = allOrgs.map(({ id }) => id)
        const isUserInEveryOrg = savedOrgs.every(({ id }) => allOrgsIds.includes(id))
        if (!isUserInEveryOrg) {
          setSelectedGlobalOrganizations(allOrgs)
          setSelectedItems(allOrgs)
        } else {
          setSelectedGlobalOrganizations(savedOrgs)
          setSelectedItems(savedOrgs)
        }
      }
    }
  }, [isFetchCurrentUserSuccess, isFetchOrganizationsSuccess, setSelectedGlobalOrganizations, allOrgs])

  useEffect(() => {
    if (allOrgs.length && selectedGlobalOrgIds.length) {
      const selectedOrgs = allOrgs.filter((o) => selectedGlobalOrgIds.includes(o.id))
      setSelectedItems(selectedOrgs)
    }
  }, [selectedGlobalOrgIds, allOrgs])

  const handleClose = () => {
    setAnchorFilterOrganizations(null)
    setSelectedGlobalOrganizations(selectedItems)
    setIsGlobalOrganizationsApiEnabled(true)
    localStorage.setItem(localStorageOrgsKey, JSON.stringify(selectedItems || []))
  }

  const getFilterLabel = (value: string) => {
    if (!selectedGlobalOrgIds.length) {
      return `Select ${value}`
    }
    const activeUnsortedOrgIds = activeUnsortedOrgs.map(({ id }) => id) || []
    const areAllUserOrgsSelected = activeUnsortedOrgIds.every((id: number) => selectedGlobalOrgIds.includes(id))
    if (areAllUserOrgsSelected) {
      return `${value}: All`
    }
    if (selectedGlobalOrgIds.length === 1) {
      return selectedGlobalOrganizations[0].title
    }
    if (selectedGlobalOrgIds.length > 1) {
      return `${selectedGlobalOrganizations[0].title} + ${selectedGlobalOrgIds.length - 1}`
    }
    return value
  }

  if (isLoading) {
    return null
  }

  const handleToggleOrganization = (organization: OrganizationShort) => () => {
    const isSelected = selectedItems.some((org) => org.id === organization.id)

    let newSelected: OrganizationShort[]

    if (isSelected) {
      newSelected = selectedItems.filter((org) => org.id !== organization.id)
    } else {
      newSelected = [...selectedItems, organization]
    }

    const sortedOrgs = sortOrganizationsByTitle(newSelected)
    setSelectedItems(sortedOrgs)
  }

  const handleSelectAll = (orgs: Organization[] | OrganizationShort[] = []) => {
    const selectedOrgs = orgs.length ? orgs : allOrgs
    setSelectedItems(selectedOrgs)
  }

  const resetCheckedInactiveOrg = () => {
    const resetCheckedInactiveOrgs = Object.keys(checkedInactiveOrgs).reduce((acc: { [key: number]: boolean }, key) => {
      acc[Number(key)] = false
      return acc
    }, {})
    setCheckedInactiveOrgs(resetCheckedInactiveOrgs)
  }

  const handleClearAll = () => {
    setSelectedGlobalOrganizations([])
    setSelectedItems([])
    setInactiveGlobalOrganizations([])
    setIsGlobalOrganizationsApiEnabled(false)
    resetCheckedInactiveOrg()
    localStorage.setItem(localStorageOrgsKey, JSON.stringify([]))
  }

  const SelectedOrganizationsTooltip = () => {
    const selectedOrgLabels = selectedGlobalOrganizations.map((org) => org.title)
    return (
      <Box>
        <Typography fontSize={'medium'} component='strong'>
          Selected Organizations
        </Typography>
        <Divider sx={{ marginBottom: 1, backgroundColor: 'white' }} />
        <List disablePadding>
          {selectedOrgLabels.map((label, index) => (
            <ListItem disablePadding style={{ padding: '2px 0' }} key={`${label}-${index}`}>
              {label}
            </ListItem>
          ))}
        </List>
      </Box>
    )
  }

  return (
    <>
      <Tooltip title={selectedGlobalOrganizations.length ? <SelectedOrganizationsTooltip /> : null} arrow>
        <Chip
          size='small'
          label={getFilterLabel('Organizations')}
          icon={<KeyboardArrowDownIcon />}
          sx={{
            margin: 1,
            paddingLeft: 1,
            paddingRight: 1,
            fontSize: '1rem',
            color: '#fff',
            '& .MuiChip-icon': { color: '#e0e0e0' },
          }}
          onClick={(e) => setAnchorFilterOrganizations(e.currentTarget)}
          variant='outlined'
        />
      </Tooltip>

      <Popover
        id='popover'
        open={openFilterOrganizations}
        anchorEl={anchorFilterOrganizations}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
        PaperProps={{
          sx: {
            maxHeight: '90vh',
            overflowY: 'auto',
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', maxHeight: '90vh', width: 320 }}>
          <Box sx={{ flexShrink: 0, padding: 1 }}>
            <TextField
              id='standard-search'
              label='Find Organizations'
              type='search'
              variant='standard'
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              sx={{ width: '100%', top: 0, marginRight: 0 }}
            />
          </Box>
          <Box>
            <Grid container wrap='nowrap'>
              <div
                style={{
                  position: 'sticky',
                  bottom: 0,
                  width: '100%',
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', padding: 1 }}>
                  <Button size='small' onClick={handleClearAll}>
                    Clear All
                  </Button>
                  <Button size='small' onClick={() => handleSelectAll(filteredOrgs)}>
                    Select All
                  </Button>
                </Box>
              </div>
            </Grid>
          </Box>
          <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
            <List sx={{ marginLeft: 2 }}>
              {filteredOrgs.map((organization) => (
                <ListItem
                  key={organization.id}
                  disableGutters
                  onChange={handleToggleOrganization(organization)}
                  sx={{ padding: 0, margin: 0 }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox checked={selectedItems.some((org) => org.id === organization.id)} tabIndex={-1} disableRipple />
                    }
                    label={organization.title}
                  />
                </ListItem>
              ))}
            </List>
          </Box>

          <InactiveOrgs
            inactiveGlobalOrgs={inactiveGlobalOrgs}
            inactiveGlobalOrganizations={inactiveGlobalOrganizations}
            setInactiveGlobalOrganizations={setInactiveGlobalOrganizations}
            checkedInactiveOrgs={checkedInactiveOrgs}
            setCheckedInactiveOrgs={setCheckedInactiveOrgs}
            setSelectedGlobalOrganizations={setSelectedItems}
            selectedGlobalOrganizations={selectedItems}
          />
        </Box>
      </Popover>
    </>
  )
}
