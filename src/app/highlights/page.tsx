'use client'

import { Box, Container, Typography } from '@mui/material'

export default function HighlightsPage() {
  return (
    <Container maxWidth='xl' sx={{ mt: -2 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Typography component='h1' variant='h4'>
          Highlights
        </Typography>
      </Box>
    </Container>
  )
}
