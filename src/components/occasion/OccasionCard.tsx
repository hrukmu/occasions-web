'use client'

import { Card, CardContent, Box, Typography, Chip, alpha, useTheme } from '@mui/material'
import {
  LocationOnOutlined as LocationIcon,
  VideocamOutlined as VideoIcon,
  PersonOutlined as PersonIcon,
  PeopleOutlined as PeopleIcon,
} from '@mui/icons-material'
import Link from 'next/link'
import { Occasion, OccasionAttendanceStatus } from '@/types/occasion'
import { getOccasionStatusColor, formatOccasionTime, formatOccasionAddress } from '@/utils/occasion'
import { OrganizationChips } from '@/components/button'

interface OccasionCardProps {
  occasion: Occasion
}

export default function OccasionCard({ occasion }: OccasionCardProps) {
  const theme = useTheme()

  return (
    <Card
      component={Link}
      href={`/occasions/${occasion.id}`}
      sx={{
        textDecoration: 'none',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: theme.shadows[4],
          borderColor: alpha(theme.palette.primary.main, 0.3),
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {/* Cover Image and Time (on mobile) */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Box
              sx={{
                width: { xs: 60, sm: 120 },
                height: { xs: 60, sm: 120 },
                flexShrink: 0,
                borderRadius: 1.5,
                overflow: 'hidden',
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                backgroundImage: `url(${occasion.coverImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            {/* Time - visible only on mobile */}
            <Typography variant='body2' color='text.secondary' sx={{ display: { xs: 'block', sm: 'none' } }}>
              {formatOccasionTime(occasion.startTime)}
            </Typography>
          </Box>

          {/* Event Info */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {/* Time - visible only on desktop */}
            <Typography variant='body2' color='text.secondary' sx={{ mb: 0.5, display: { xs: 'none', sm: 'block' } }}>
              {formatOccasionTime(occasion.startTime)}
            </Typography>

            {/* Title */}
            <Typography variant='h6' sx={{ mb: 1.5, lineHeight: 1.3, fontWeight: 600 }}>
              {occasion.title}
            </Typography>

            {/* Organizer */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <PersonIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant='body2' color='text.secondary' sx={{ flexShrink: 0 }}>
                By
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 0, flex: 1 }}>
                <OrganizationChips
                  organizations={[occasion.organizer, ...(occasion.coOrganizers || [])]}
                  maxToRender={1}
                  chipSx={{ height: 20, fontSize: '0.75rem' }}
                  gap={0.5}
                  disableLinks={true}
                />
              </Box>
            </Box>

            {/* Location */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {occasion.isVirtual ? (
                <VideoIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              ) : (
                <LocationIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              )}
              <Typography
                variant='body2'
                color='text.secondary'
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {formatOccasionAddress(occasion)}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Bottom Bar - Status and Attendees Count */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mt: 2,
            pt: 2,
            borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          }}
        >
          <Chip
            label={occasion.status}
            size='small'
            color={getOccasionStatusColor(OccasionAttendanceStatus.Invited)}
            sx={{
              fontWeight: 500,
              fontSize: '0.75rem',
            }}
          />
          {occasion.attendees && occasion.attendees.length > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <PeopleIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Typography variant='body2' color='text.secondary' sx={{ fontWeight: 500 }}>
                {occasion.attendees.length}
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}
