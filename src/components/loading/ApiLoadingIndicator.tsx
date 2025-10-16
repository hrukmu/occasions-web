import { Box, CircularProgress, SxProps, Theme } from '@mui/material'
import { useIsFetching, useIsMutating } from '@tanstack/react-query'

interface ApiLoadingIndicatorProps {
  sx?: SxProps<Theme>
}
export const ApiLoadingIndicator: React.FC<ApiLoadingIndicatorProps> = ({ sx }) => {
  const isFetching = useIsFetching()
  const isMutating = useIsMutating()

  return isFetching || isMutating ? (
    <Box sx={{ display: 'flex', ...sx }}>
      <CircularProgress size='47px' />
    </Box>
  ) : null
}
