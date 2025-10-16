'use client'

import { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'

export type AuthHeaderProps = {
  title: string
  subtitle?: ReactNode
  align?: 'left' | 'center' | 'right'
}

export function AuthHeader({ title, subtitle, align = 'center' }: AuthHeaderProps) {
  return (
    <Box textAlign={align}>
      <Typography variant='h6' component='h1' gutterBottom color='text.primary'>
        {title}
      </Typography>
      {subtitle ? (
        typeof subtitle === 'string' ? (
          <Typography variant='body2' color='text.secondary'>
            {subtitle}
          </Typography>
        ) : (
          <Box color='text.secondary' sx={{ '& a': { color: 'primary.main' } }}>
            {subtitle}
          </Box>
        )
      ) : null}
    </Box>
  )
}
