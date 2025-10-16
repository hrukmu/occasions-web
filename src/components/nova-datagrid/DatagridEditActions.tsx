import { FC } from 'react'
import { Stack, IconButton, Tooltip } from '@mui/material'
import DeleteIcon from '@mui/icons-material/DeleteOutlineOutlined'
import EditIcon from '@mui/icons-material/ModeEditOutlineOutlined'

interface DatagridEditActionsProps {
  onEdit?: () => void
  onDelete?: () => void
  shouldShowEditButton?: boolean
  shouldShowDeleteButton?: boolean
  isDisabled?: boolean
  editButtonAriaLabel?: string
  deleteButtonAriaLabel?: string
}

export const DatagridEditActions: FC<DatagridEditActionsProps> = ({
  onEdit,
  onDelete,
  shouldShowEditButton = true,
  shouldShowDeleteButton = true,
  isDisabled = false,
  editButtonAriaLabel = 'edit',
  deleteButtonAriaLabel = 'delete',
}) => {
  return (
    <Stack direction='row' justifyContent='center' alignItems='center' spacing={1}>
      {shouldShowEditButton && onEdit && (
        <Tooltip title={editButtonAriaLabel}>
          <span>
            <IconButton aria-label={editButtonAriaLabel} disabled={isDisabled} size='small' onClick={onEdit}>
              <EditIcon fontSize='small' />
            </IconButton>
          </span>
        </Tooltip>
      )}

      {shouldShowDeleteButton && onDelete && (
        <Tooltip title={deleteButtonAriaLabel}>
          <span>
            <IconButton aria-label={deleteButtonAriaLabel} disabled={isDisabled} color='error' size='small' onClick={onDelete}>
              <DeleteIcon fontSize='small' />
            </IconButton>
          </span>
        </Tooltip>
      )}
    </Stack>
  )
}
