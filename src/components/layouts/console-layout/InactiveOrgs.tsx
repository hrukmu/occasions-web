import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { Checkbox, Collapse, Divider, FormControlLabel, List, ListItem, ListItemText, Typography } from '@mui/material'
import ListItemButton from '@mui/material/ListItemButton'
import { ExpandLessOutlined as ExpandLess, ExpandMoreOutlined as ExpandMore } from '@mui/icons-material'
import { Organization, OrganizationShort } from '@/types'
import { sortOrganizationsByTitle } from '@/utils'

interface InactiveOrgsProps {
  inactiveGlobalOrgs: Organization[]
  selectedGlobalOrganizations: OrganizationShort[]
  setInactiveGlobalOrganizations: Dispatch<SetStateAction<OrganizationShort[]>>
  setSelectedGlobalOrganizations: Dispatch<SetStateAction<OrganizationShort[]>>
  inactiveGlobalOrganizations: OrganizationShort[]
  checkedInactiveOrgs: Record<number, boolean>
  setCheckedInactiveOrgs: Dispatch<SetStateAction<Record<number, boolean>>>
}

export const InactiveOrgs: React.FC<InactiveOrgsProps> = ({
  inactiveGlobalOrganizations,
  setInactiveGlobalOrganizations,
  inactiveGlobalOrgs,
  checkedInactiveOrgs,
  setCheckedInactiveOrgs,
  setSelectedGlobalOrganizations,
  selectedGlobalOrganizations,
}) => {
  const [open, setOpen] = useState(false)
  const inactiveGlobalOrgsCount = inactiveGlobalOrgs.length
  const selectedInactiveGlobalOrgsCount = inactiveGlobalOrganizations.length

  useEffect(() => {
    if (!selectedGlobalOrganizations.length) {
      setInactiveGlobalOrganizations([])
      setCheckedInactiveOrgs((prev) => {
        if (!Object.keys(prev).length) {
          return prev
        }
        const reset = Object.keys(prev).reduce<Record<number, boolean>>((acc, key) => {
          acc[Number(key)] = false
          return acc
        }, {})
        return reset
      })
      return
    }

    const updatedInactiveOrgs = inactiveGlobalOrgs.filter((org) =>
      selectedGlobalOrganizations.some((organization) => org.id === organization.id)
    )

    setInactiveGlobalOrganizations((prev) => {
      const hasSameLength = prev.length === updatedInactiveOrgs.length
      const hasSameIds = hasSameLength && prev.every((org, index) => org.id === updatedInactiveOrgs[index]?.id)
      if (hasSameIds) {
        return prev
      }
      return updatedInactiveOrgs
    })

    setCheckedInactiveOrgs((prev) => {
      const next = { ...prev }
      let changed = false

      updatedInactiveOrgs.forEach((org) => {
        if (!next[org.id]) {
          next[org.id] = true
          changed = true
        }
      })

      if (!changed) {
        return prev
      }

      return next
    })
  }, [inactiveGlobalOrgs, selectedGlobalOrganizations, setCheckedInactiveOrgs, setInactiveGlobalOrganizations])

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, organization: OrganizationShort) => {
    const checked = e.target.checked
    const isSelected = inactiveGlobalOrgs.some((org) => org.id === organization.id)
    const organizationId = organization.id

    let updatedInactiveOrgs: OrganizationShort[]
    let updatedSelectedGlobalOrganizations: OrganizationShort[]

    if (isSelected && checked) {
      updatedInactiveOrgs = [...inactiveGlobalOrganizations, organization]
      setCheckedInactiveOrgs({ ...checkedInactiveOrgs, [organizationId]: checked })
      updatedSelectedGlobalOrganizations = [...selectedGlobalOrganizations, organization]
    } else {
      updatedInactiveOrgs = inactiveGlobalOrganizations.filter((org) => org.id !== organization.id)
      setCheckedInactiveOrgs({ ...checkedInactiveOrgs, [organizationId]: checked })
      updatedSelectedGlobalOrganizations = selectedGlobalOrganizations.filter((org) => org.id !== organization.id)
    }

    setInactiveGlobalOrganizations(updatedInactiveOrgs)
    setSelectedGlobalOrganizations(updatedSelectedGlobalOrganizations)
  }

  const handleClick = () => {
    setOpen(!open)
  }

  const getInactiveTitleStr = () => {
    return (
      <>
        <Typography variant={'subtitle1'} component={'p'} sx={{ fontSize: '16px', weight: 600, paddingLeft: 1, opacity: 0.7 }}>
          Inactive Orgs: {`${selectedInactiveGlobalOrgsCount} / ${inactiveGlobalOrgsCount}`} selected
        </Typography>
        <Divider orientation={'horizontal'} sx={{ marginLeft: 1 }} />
      </>
    )
  }

  const sortedInactiveGlobalOrgs = sortOrganizationsByTitle(inactiveGlobalOrgs)

  return inactiveGlobalOrgsCount ? (
    <List sx={{ paddingTop: 1 }}>
      <ListItemButton onClick={handleClick}>
        <ListItemText primary={getInactiveTitleStr()} />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>

      <Collapse in={open} timeout='auto' unmountOnExit>
        <List sx={{ marginLeft: 2, maxHeight: 150, overflowY: 'auto' }}>
          {sortedInactiveGlobalOrgs.map((organization) => (
            <ListItem key={organization.id} disableGutters sx={{ padding: 0, margin: 0 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={checkedInactiveOrgs[organization.id] || false}
                    onChange={(e) => {
                      handleCheckboxChange(e, organization)
                    }}
                    tabIndex={-1}
                    disableRipple
                  />
                }
                label={organization.title}
              />
            </ListItem>
          ))}
        </List>
      </Collapse>
    </List>
  ) : null
}
