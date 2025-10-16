import * as React from 'react'
import { Avatar, Chip, SxProps, Theme, Tooltip } from '@mui/material'
import { ChipLink } from './ChipLink'

interface NovaChipProps {
  label: string
  icon?: React.ReactElement
  to?: string
  onDelete?: () => void
  avatarUrl?: string
  sx?: SxProps<Theme>
  isTooltipDisabled?: boolean
}

export const NovaChip: React.FC<NovaChipProps> = ({ to, onDelete, avatarUrl, label, icon, sx, isTooltipDisabled = false }) => {
  const chipProps: any = {
    sx: {
      whiteSpace: 'normal',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: '278px',
      ...sx,
    },
    label,
    variant: 'outlined',
    color: to ? 'primary' : 'default',
    size: 'small',
    onDelete,
    avatar: avatarUrl ? <Avatar src={avatarUrl} /> : undefined,
    icon,
    onClick: (event: any) => {
      event?.stopPropagation()
    },
  }

  if (to) {
    chipProps.component = ChipLink
    chipProps.href = to
  }

  return (
    <Tooltip
      title={label}
      placement='bottom-start'
      disableFocusListener={isTooltipDisabled}
      disableHoverListener={isTooltipDisabled}
    >
      <Chip {...chipProps} />
    </Tooltip>
  )
}
