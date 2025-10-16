import { Breakpoint } from '@mui/material'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { JSX } from 'react'
import { StandardDialogActions } from './StandardDialogActions'

interface DeleteModalProps {
  isOpen: boolean
  title: string
  helperText?: string | JSX.Element
  handleClose: () => void
  handleSubmit: () => void
  maxWidth?: false | Breakpoint | undefined
  isLoading: boolean
  submitButtonTitle?: string
  actionHelperText?: string | JSX.Element
  actionHelperTextColor?: string
}
export const DeleteModal: React.FC<DeleteModalProps> = ({
  isOpen,
  title,
  helperText,
  handleClose,
  handleSubmit,
  maxWidth,
  isLoading,
  submitButtonTitle = 'Delete',
  actionHelperText,
  actionHelperTextColor,
}) => {
  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth={maxWidth || 'md'} aria-labelledby={`main-dialog-${title}`}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent dividers>
        <DialogContentText sx={{ marginBottom: 2, marginTop: 0, width: '400px' }}>
          {helperText || 'Are you sure?'}
        </DialogContentText>
      </DialogContent>
      <StandardDialogActions
        onCancel={handleClose}
        onSubmit={handleSubmit}
        submitType='button'
        submitButtonTitle={submitButtonTitle}
        isLoading={isLoading}
        helperText={actionHelperText}
        helperTextColor={actionHelperTextColor}
        padding={2}
      />
    </Dialog>
  )
}
