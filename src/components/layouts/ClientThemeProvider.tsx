'use client'

import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { useTheme } from '@/hooks'
import { darkTheme, lightTheme } from '@/themes'

export default function ClientThemeProvider({ children }: { children: React.ReactNode }) {
  const { actualMode } = useTheme()
  const theme = actualMode === 'dark' ? darkTheme : lightTheme

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  )
}
