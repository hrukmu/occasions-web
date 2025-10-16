'use client'

import { useState } from 'react'
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  useTheme,
  alpha,
} from '@mui/material'
import { MenuOutlined as MenuIcon, EventOutlined as Event } from '@mui/icons-material'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { OrganizationsGlobalFilter } from './OrganizationsGlobalFilter'
import { RouteBreadcrumbs } from './RouteBreadcrumbs'
import { UserIcon } from './UserIcon'
import { APP_NAME } from '@/utils/env'
import { TogetherGreaterIcon } from '@/components/icons/TogetherGreaterIcon'

const drawerWidth = 240

const menuItems = [
  {
    text: 'Occasions',
    icon: <Event />,
    href: '/occasions',
  },
]

interface ConsoleLayoutProps {
  children: React.ReactNode
}

export default function ConsoleLayout({ children }: ConsoleLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const theme = useTheme()
  const pathname = usePathname()

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen)
  }

  const closeDrawer = () => {
    setDrawerOpen(false)
  }

  const drawer = (
    <Box>
      <Toolbar>
        <Typography variant='h6' noWrap component='div'>
          {`${APP_NAME} Console`}
        </Typography>
      </Toolbar>
      <List>
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.text} href={item.href} style={{ textDecoration: 'none', color: 'inherit' }}>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={closeDrawer}
                  sx={{
                    backgroundColor: isActive ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, 0.05),
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: isActive ? theme.palette.primary.main : 'inherit',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    sx={{
                      color: isActive ? theme.palette.primary.main : 'inherit',
                    }}
                  />
                </ListItemButton>
              </ListItem>
            </Link>
          )
        })}
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position='fixed'
        sx={{
          width: '100%',
        }}
      >
        <Toolbar>
          <IconButton color='inherit' aria-label='open drawer' edge='start' onClick={toggleDrawer} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Link href='/' style={{ textDecoration: 'none' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 3, color: 'text.primary' }}>
              <TogetherGreaterIcon sx={{ fontSize: 28 }} />
              <Typography variant='h6' component='div' sx={{ color: 'inherit', display: { xs: 'none', md: 'block' } }}>
                {APP_NAME}
              </Typography>
            </Box>
          </Link>
          <Box sx={{ marginRight: 3 }}>
            <OrganizationsGlobalFilter />
          </Box>
          <Box sx={{ marginLeft: 'auto' }}>
            <UserIcon />
          </Box>
        </Toolbar>
      </AppBar>

      <Box component='nav' sx={{ flexShrink: 0 }}>
        <Drawer
          variant='temporary'
          open={drawerOpen}
          onClose={toggleDrawer}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component='main'
        sx={{
          flexGrow: 1,
          p: 0,
          width: '100%',
        }}
      >
        <Toolbar />
        <RouteBreadcrumbs />
        {children}
      </Box>
    </Box>
  )
}
