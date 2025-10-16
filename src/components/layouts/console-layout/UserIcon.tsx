'use client'

import { useState } from 'react'
import { styled, alpha } from '@mui/material/styles'
import Menu, { MenuProps } from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Divider from '@mui/material/Divider'
import CallMadeIcon from '@mui/icons-material/CallMadeOutlined'
import Avatar from '@mui/material/Avatar'
import LogoutIcon from '@mui/icons-material/LogoutOutlined'
import SettingsIcon from '@mui/icons-material/SettingsOutlined'

import { Box, IconButton, Tooltip } from '@mui/material'
import { useCurrentUserFull, useSignout } from '@/apis'
import { getName } from '@/utils'
import { useRouter } from 'next/navigation'

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'right',
    }}
    transformOrigin={{
      vertical: 'top',
      horizontal: 'right',
    }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color: theme.palette.mode === 'light' ? 'rgb(55, 65, 81)' : theme.palette.grey[300],
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    '& .MuiMenu-list': {
      padding: '4px 0',
    },
    '& .MuiMenuItem-root': {
      '& .MuiSvgIcon-root': {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      '&:active': {
        backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity),
      },
    },
  },
}))

export const UserIcon: React.FC = () => {
  const router = useRouter()
  const { data: user } = useCurrentUserFull()
  const { mutate: handleLogout } = useSignout()

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const open = Boolean(anchorEl)
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleGoToProfile = () => {
    router.push(`/settings/users/${user?.id}`)
    handleClose()
  }

  const handleGoToSettings = () => {
    router.push('/settings')
    handleClose()
  }

  return (
    <div>
      <Tooltip title='User settings'>
        <Box sx={{ position: 'relative' }}>
          {/* ApiLoadingIndicator removed - it was causing constant re-renders of the entire layout 
              because useIsFetching() triggers on every API call in the app */}
          <IconButton onClick={handleClick} sx={{ p: 0 }}>
            <Avatar alt={getName(user?.firstName, user?.lastName, user?.displayName)} />
          </IconButton>
        </Box>
      </Tooltip>
      <StyledMenu
        id='user-settings-menu'
        slotProps={{
          list: {
            'aria-labelledby': 'user-settings-button',
          },
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem onClick={handleGoToProfile} disableRipple>
          <CallMadeIcon />
          {getName(user?.firstName, user?.lastName, user?.displayName)}
        </MenuItem>
        <MenuItem onClick={handleGoToSettings} disableRipple>
          <SettingsIcon />
          Settings
        </MenuItem>

        <Divider sx={{ my: 0.5 }} />
        <MenuItem onClick={() => handleLogout()} disableRipple>
          <LogoutIcon />
          Logout
        </MenuItem>
      </StyledMenu>
    </div>
  )
}
