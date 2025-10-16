import { Button, DialogActions, Typography, Box } from '@mui/material'
import { ReactNode } from 'react'

interface StandardDialogActionsProps {
  onCancel: () => void
  onSubmit?: () => void
  cancelButtonTitle?: string
  submitButtonTitle?: string
  isLoading?: boolean
  submitType?: 'button' | 'submit'
  padding?: string | number
  helperText?: string | ReactNode
  helperTextColor?: string
  cancelDisabled?: boolean
  submitDisabled?: boolean
}

export const StandardDialogActions: React.FC<StandardDialogActionsProps> = ({
  onCancel,
  onSubmit,
  cancelButtonTitle = 'Cancel',
  submitButtonTitle = 'Submit',
  isLoading = false,
  submitType = 'submit',
  padding = 0,
  helperText,
  helperTextColor = 'text.secondary',
  cancelDisabled = false,
  submitDisabled = false,
}) => {
  return (
    <>
      {helperText && (
        <Box sx={{ pl: 2, pb: 1 }}>
          <Typography variant='body2' sx={{ color: helperTextColor }}>
            {helperText}
          </Typography>
        </Box>
      )}
      <DialogActions sx={padding !== undefined ? { padding } : undefined}>
        <Button onClick={onCancel} disabled={isLoading || cancelDisabled} sx={{ color: 'text.secondary' }}>
          {cancelButtonTitle}
        </Button>
        <Button
          type={submitType}
          onClick={submitType === 'button' ? onSubmit : undefined} // Only call onSubmit if submitType is 'button', else it will be handled by the form submission
          disabled={isLoading || submitDisabled}
          color='primary'
        >
          {submitButtonTitle}
        </Button>
      </DialogActions>
    </>
  )
}
