'use client'

import { AppBar, Box, Toolbar, Typography, useTheme } from '@mui/material'
import Link from 'next/link'
import { APP_NAME } from '@/utils/env'
import { TogetherGreaterIcon } from '@/components/icons/TogetherGreaterIcon'

interface AuthShellProps {
  children: React.ReactNode
}

export default function AuthShell({ children }: AuthShellProps) {
  const theme = useTheme()
  const baseBackground = theme.palette.mode === 'dark' ? '#060b13' : theme.palette.background.default

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: baseBackground,
        transition: 'background 0.3s ease',
      }}
    >
      <AppBar
        position='fixed'
        sx={{
          backgroundColor: baseBackground,
          boxShadow: 'none',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Link href='/' style={{ textDecoration: 'none' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}>
              <TogetherGreaterIcon sx={{ fontSize: 32 }} />
              <Typography variant='h6' component='div' sx={{ color: 'text.primary' }}>
                {APP_NAME}
              </Typography>
            </Box>
          </Link>
        </Toolbar>
      </AppBar>

      <Box component='main'>
        <Toolbar />
        {children}
      </Box>
    </Box>
  )
}
