import { Box, Chip, SxProps, Theme, Tooltip, Typography } from '@mui/material'
import { OrganizationShort } from '@/types'
import { NovaChip } from './NovaChip'

interface OrganizationChipsProps {
  organizations: OrganizationShort[]
  containerSx?: SxProps<Theme>
  chipSx?: SxProps<Theme>
  isTooltipDisabled?: boolean
  maxToRender?: number
  gap?: number
  disableLinks?: boolean
}
export const OrganizationChips: React.FC<OrganizationChipsProps> = ({
  organizations,
  containerSx = {},
  chipSx = {},
  isTooltipDisabled = false,
  maxToRender = 1000,
  gap = 1,
  disableLinks = false,
}) => {
  if (!organizations || organizations.length === 0) {
    return null
  }

  const totalOrgsCount = organizations.length
  const leftoverCount = totalOrgsCount - maxToRender
  const hasLeftover = leftoverCount > 0

  const visibleOrgs = hasLeftover ? organizations.slice(0, maxToRender) : organizations

  const leftoverOrgs = hasLeftover ? organizations.slice(maxToRender) : []

  const renderTooltipContent = () => (
    <Box>
      {leftoverOrgs.map((org) => (
        <Typography component={'div'} variant='body2' key={org.id}>
          {org.title || 'unknown organization'}
        </Typography>
      ))}
    </Box>
  )

  return (
    <Box
      display='flex'
      flexWrap='nowrap'
      gap={gap}
      sx={{
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        height: '100%',
        alignItems: 'center',
        ...containerSx,
      }}
    >
      {visibleOrgs.map((org) => (
        <NovaChip
          key={org.id}
          label={org.title || 'Unknown Organization'}
          to={disableLinks ? undefined : `/settings/organizations/${org.id}`}
          sx={chipSx}
          isTooltipDisabled={isTooltipDisabled}
        />
      ))}

      {hasLeftover && (
        <Tooltip placement='bottom' title={renderTooltipContent()}>
          <Chip
            label={`+ ${leftoverCount}`}
            sx={{
              height: 24,
              fontSize: '0.9rem',
              lineHeight: '18px',
              padding: '0 6px',
              minWidth: 'unset',
              width: 'auto',
              '& .MuiChip-label': {
                padding: '0 6px',
              },
              ...chipSx,
            }}
          />
        </Tooltip>
      )}
    </Box>
  )
}
