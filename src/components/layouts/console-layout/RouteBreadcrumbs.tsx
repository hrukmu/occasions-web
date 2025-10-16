'use client'

import { Box, Link, Breadcrumbs, Container } from '@mui/material'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo } from 'react'
import { routeBreadCrumbList } from './routeBreadCrumbList'
import { generateBreadcrumbs } from '@/utils/breadcrumbUtils'

export const RouteBreadcrumbs = () => {
  const pathname = usePathname()

  const breadcrumbs = useMemo(() => {
    return generateBreadcrumbs(pathname, routeBreadCrumbList)
  }, [pathname])

  if (breadcrumbs.length === 0) {
    return null
  }

  return (
    <Container maxWidth='xl'>
      <Box sx={{ py: 3, px: 2 }}>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          {breadcrumbs.map(({ path, breadcrumb, isLast }) => {
            if (isLast) {
              // Last breadcrumb should not be a link
              return (
                <span key={path} style={{ color: 'text.primary' }}>
                  {breadcrumb}
                </span>
              )
            }

            return (
              <Link key={path} underline='hover' component={NextLink} color='inherit' href={path}>
                {breadcrumb}
              </Link>
            )
          })}
        </Breadcrumbs>
      </Box>
    </Container>
  )
}
