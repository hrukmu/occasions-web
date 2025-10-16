import { Breakpoint, Stack } from '@mui/material'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'

interface MainModalProps {
  isOpen: boolean
  title: string
  helperText?: string
  handleClose: () => void
  maxWidth?: false | Breakpoint | undefined
  children: React.ReactNode
}
export const MainModal: React.FC<MainModalProps> = ({ isOpen, title, helperText, handleClose, children, maxWidth }) => {
  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth={maxWidth || 'md'} aria-labelledby={`main-dialog-${title}`}>
      <Stack direction='row' spacing={2} paddingLeft={2} justifyContent={'flex-start'} alignItems='center'>
        <DialogTitle>{title}</DialogTitle>
      </Stack>
      <DialogContent dividers>
        {helperText ? <DialogContentText sx={{ marginBottom: 2, marginTop: 0 }}>{helperText}</DialogContentText> : null}
        {children}
      </DialogContent>
    </Dialog>
  )
}
