'use client'

import { Box, AppBar, Toolbar, Typography, Button, useTheme, alpha } from '@mui/material'
import Link from 'next/link'
import { APP_NAME } from '@/utils/env'
import { TogetherGreaterIcon } from '@/components/icons/TogetherGreaterIcon'

interface GeneralLayoutProps {
  children: React.ReactNode
}

export default function GeneralLayout({ children }: GeneralLayoutProps) {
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
          backgroundColor: 'transparent',
          backdropFilter: 'blur(10px)',
          background: alpha(theme.palette.background.paper, 0.8),
          boxShadow: 'none',
          borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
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
          <Link href='/occasions' style={{ textDecoration: 'none' }}>
            <Button
              variant='contained'
              sx={{
                background: 'linear-gradient(135deg, #3282b8, #7209b7)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #2c7da0, #5f2b89)',
                },
              }}
            >
              Go To Console
            </Button>
          </Link>
        </Toolbar>
      </AppBar>

      <Box component='main' sx={{ minHeight: '100vh', backgroundColor: 'transparent' }}>
        <Toolbar /> {/* Spacer for fixed AppBar */}
        {children}
      </Box>
    </Box>
  )
}
