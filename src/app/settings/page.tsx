'use client'

import { useState, useEffect } from 'react'
import { Container, Box, Tabs, Tab } from '@mui/material'
import { SettingsOutlined as Settings, PeopleOutline as People, BusinessOutlined as Business } from '@mui/icons-material'
import { useSearchParams, useRouter } from 'next/navigation'
import { GeneralSettings, UsersSettings, OrganizationsSettings } from '@/components/settings'

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  )
}

function a11yProps(index: number) {
  return {
    id: `settings-tab-${index}`,
    'aria-controls': `settings-tabpanel-${index}`,
  }
}

export default function SettingsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [value, setValue] = useState(0)

  // Handle URL parameter for tab selection
  useEffect(() => {
    const tab = searchParams.get('tab')
    switch (tab) {
      case 'users':
        setValue(1)
        break
      case 'organizations':
        setValue(2)
        break
      default:
        setValue(0)
        break
    }
  }, [searchParams])

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)

    // Update URL without causing a page reload
    const tabNames = ['general', 'users', 'organizations']
    const newParams = new URLSearchParams(searchParams.toString())

    if (newValue === 0) {
      newParams.delete('tab')
    } else {
      newParams.set('tab', tabNames[newValue])
    }

    const newUrl = newParams.toString() ? `/settings?${newParams.toString()}` : '/settings'
    router.replace(newUrl, { scroll: false })
  }

  return (
    <Container maxWidth='xl' sx={{ mt: -2 }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label='settings tabs'>
          <Tab icon={<Settings />} label='General' iconPosition='start' {...a11yProps(0)} />
          <Tab icon={<People />} label='Users' iconPosition='start' {...a11yProps(1)} />
          <Tab icon={<Business />} label='Organizations' iconPosition='start' {...a11yProps(2)} />
        </Tabs>
      </Box>

      <TabPanel value={value} index={0}>
        <Box sx={{ mt: 3 }}>
          <GeneralSettings />
        </Box>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Box sx={{ mt: 3 }}>
          <UsersSettings />
        </Box>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Box sx={{ mt: 3 }}>
          <OrganizationsSettings />
        </Box>
      </TabPanel>
    </Container>
  )
}
