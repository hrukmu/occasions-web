'use client'

import { Box, Paper, FormControl, InputLabel, Select, MenuItem, SelectChangeEvent, Typography } from '@mui/material'
import {
  DarkModeOutlined as DarkModeIcon,
  LightModeOutlined as LightModeIcon,
  SettingsSuggestOutlined as SettingsSuggestIcon,
} from '@mui/icons-material'
import { useTheme } from '../../hooks/theme'

export const GeneralSettings = () => {
  const { mode, setMode } = useTheme()

  const handleThemeChange = (event: SelectChangeEvent<string>) => {
    setMode(event.target.value as 'light' | 'dark' | 'system')
  }

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant='h6' gutterBottom mb={3}>
        Appearance
      </Typography>

      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Theme Mode</InputLabel>
        <Select value={mode} label='Theme Mode' onChange={handleThemeChange}>
          <MenuItem value='system'>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <SettingsSuggestIcon />
              <Box>
                <Typography variant='body1'>System</Typography>
                <Typography variant='caption' color='text.secondary'>
                  Use system theme setting
                </Typography>
              </Box>
            </Box>
          </MenuItem>
          <MenuItem value='light'>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <LightModeIcon />
              <Box>
                <Typography variant='body1'>Light</Typography>
                <Typography variant='caption' color='text.secondary'>
                  Light theme
                </Typography>
              </Box>
            </Box>
          </MenuItem>
          <MenuItem value='dark'>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <DarkModeIcon />
              <Box>
                <Typography variant='body1'>Dark</Typography>
                <Typography variant='caption' color='text.secondary'>
                  Dark theme
                </Typography>
              </Box>
            </Box>
          </MenuItem>
        </Select>
      </FormControl>

      <Typography variant='body2' color='text.secondary'>
        Choose your preferred theme mode. System will automatically switch between light and dark based on your operating system
        settings.
      </Typography>
    </Paper>
  )
}
