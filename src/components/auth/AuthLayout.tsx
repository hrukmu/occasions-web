'use client'

import { ReactNode } from 'react'
import { Container } from '@mui/material'

export type AuthLayoutProps = {
  children: ReactNode
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false
}

export function AuthLayout({ children, maxWidth = 'sm' }: AuthLayoutProps) {
  return (
    <Container
      maxWidth={maxWidth}
      sx={(theme) => {
        const toolbarMixin = theme.mixins.toolbar as Record<string, any>
        const baseToolbarHeight = typeof toolbarMixin?.minHeight === 'number' ? toolbarMixin.minHeight : 64
        const landscapeToolbarHeight =
          typeof toolbarMixin?.['@media (min-width:0px) and (orientation: landscape)']?.minHeight === 'number'
            ? toolbarMixin['@media (min-width:0px) and (orientation: landscape)'].minHeight
            : baseToolbarHeight
        const desktopToolbarHeight =
          typeof toolbarMixin?.['@media (min-width:600px)']?.minHeight === 'number'
            ? toolbarMixin['@media (min-width:600px)'].minHeight
            : baseToolbarHeight

        return {
          minHeight: `calc(100vh - ${baseToolbarHeight}px)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 6, md: 8 },
          '@media (min-width:0px) and (orientation: landscape)': {
            minHeight: `calc(100vh - ${landscapeToolbarHeight}px)`,
          },
          [theme.breakpoints.up('sm')]: {
            minHeight: `calc(100vh - ${desktopToolbarHeight}px)`,
          },
        }
      }}
    >
      {children}
    </Container>
  )
}
