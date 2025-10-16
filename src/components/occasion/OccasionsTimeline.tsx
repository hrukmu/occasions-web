'use client'

import { Box, Typography, alpha, useTheme } from '@mui/material'
import { Occasion } from '@/types/occasion'
import { turnOccasionsIntoSections } from '@/utils/occasion'
import OccasionCard from './OccasionCard'

interface OccasionsTimelineProps {
  occasions: Occasion[]
}

export default function OccasionsTimeline({ occasions }: OccasionsTimelineProps) {
  const theme = useTheme()
  const occasionSections = turnOccasionsIntoSections(occasions)

  return (
    <Box sx={{ position: 'relative' }}>
      {occasionSections.map((section, sectionIndex) => (
        <Box
          key={sectionIndex}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: 2, md: 3 },
            mb: 0,
            position: 'relative',
          }}
        >
          {/* Timeline Left Side - Date */}
          <Box
            sx={{
              width: { xs: '100%', md: 180 },
              flexShrink: 0,
              position: { xs: 'relative', md: 'sticky' },
              top: { xs: 'auto', md: 80 },
              alignSelf: { xs: 'auto', md: 'flex-start' },
              zIndex: 1,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                mb: { xs: 0.5, md: 2 },
              }}
            >
              <Box sx={{ flex: { xs: 0, md: 1 }, textAlign: { xs: 'left', md: 'right' } }}>
                <Typography variant='h6' sx={{ fontWeight: 600, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
                  {section.date}
                </Typography>
                <Typography variant='body2' color='text.secondary' sx={{ whiteSpace: 'nowrap' }}>
                  {section.weekday}
                </Typography>
              </Box>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  flexShrink: 0,
                  boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.1)}`,
                  display: { xs: 'none', md: 'block' },
                }}
              />
            </Box>
          </Box>

          {/* Events Cards */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, pb: 4 }}>
            {section.occasions.map((occasion) => (
              <OccasionCard key={occasion.id} occasion={occasion} />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  )
}
