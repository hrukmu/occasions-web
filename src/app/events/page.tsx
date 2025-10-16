'use client'

import { Container, Box, Typography } from '@mui/material'

export default function EventsPage() {
  return (
    <Container maxWidth='xl' sx={{ mt: -2 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
          <Typography component='h1' variant='h4'>
            Events
          </Typography>
          <Typography component='p' variant='body1' color='text.secondary'>
            Review and manage events across your organization.
          </Typography>
        </Box>

        {/* Events content to be added */}
      </Box>
    </Container>
  )
}
