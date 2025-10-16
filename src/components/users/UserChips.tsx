import { Box, Chip, SxProps, Theme, Tooltip, Typography } from '@mui/material'
import { UserShort } from '@/types'
import { getUserDisplayName } from '@/utils/user'
import { NovaChip } from '../button/NovaChip'

interface UserChipProps {
  user: UserShort
  sx?: SxProps<Theme>
  isTooltipDisabled?: boolean
}

export const UserChip: React.FC<UserChipProps> = ({
  user,
  sx = {},
  isTooltipDisabled = false,
}) => {
  if (!user) {
    return null
  }

  const displayName = getUserDisplayName(user)

  return (
    <NovaChip
      label={displayName}
      to={`/settings/users/${user.id}`}
      sx={sx}
      isTooltipDisabled={isTooltipDisabled}
    />
  )
}

interface UserChipsProps {
  users: UserShort[]
  containerSx?: SxProps<Theme>
  chipSx?: SxProps<Theme>
  isTooltipDisabled?: boolean
  maxToRender?: number
  gap?: number
}

export const UserChips: React.FC<UserChipsProps> = ({
  users,
  containerSx = {},
  chipSx = {},
  isTooltipDisabled = false,
  maxToRender = 1000,
  gap = 1,
}) => {
  if (!users || users.length === 0) {
    return null
  }

  const totalUsersCount = users.length
  const leftoverCount = totalUsersCount - maxToRender
  const hasLeftover = leftoverCount > 0

  const visibleUsers = hasLeftover ? users.slice(0, maxToRender) : users

  const leftoverUsers = hasLeftover ? users.slice(maxToRender) : []

  const renderTooltipContent = () => (
    <Box>
      {leftoverUsers.map((user) => (
        <Typography component={'div'} variant='body2' key={user.id}>
          {getUserDisplayName(user)}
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
      {visibleUsers.map((user) => (
        <UserChip
          key={user.id}
          user={user}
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
            }}
          />
        </Tooltip>
      )}
    </Box>
  )
}