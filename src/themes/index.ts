import { alpha, createTheme } from '@mui/material/styles'

const lightThemeBase = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#3282b8', light: '#5fa5d6', dark: '#1f5a85' },
    secondary: { main: '#7209b7', light: '#9c4fd8', dark: '#4a0572' },
    background: { default: '#f0f4f9', paper: '#ffffff' },
    text: { primary: '#171717', secondary: '#6b7280' },
  },
  typography: { fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif' },
  components: {
    MuiCard: {
      styleOverrides: { root: { boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)', borderRadius: 12 } },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none', backgroundColor: '#ffffff' } } },
  },
})

lightThemeBase.components = {
  ...lightThemeBase.components,
  MuiSvgIcon: {
    styleOverrides: {
      root: {
        transition: 'color 0.2s ease, transform 0.2s ease',
      },
    },
  },
}

export const lightTheme = lightThemeBase

const darkThemeBase = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#60a5fa', light: '#93c5fd', dark: '#3b82f6' },
    secondary: { main: '#a855f7', light: '#c084fc', dark: '#8b5cf6' },
    background: { default: '#0b1220', paper: '#131d2b' },
    text: { primary: '#f1f5f9', secondary: '#94a3b8' },
  },
  typography: { fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif' },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.32), 0 2px 4px -2px rgb(0 0 0 / 0.36)',
          borderRadius: 12,
          backgroundColor: '#131d2b',
        },
      },
    },
    MuiButton: { styleOverrides: { root: { borderRadius: 8, fontWeight: 500 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none', backgroundColor: '#131d2b' } } },
  },
})

darkThemeBase.components = {
  ...darkThemeBase.components,
  MuiSvgIcon: {
    styleOverrides: {
      root: {
        color: darkThemeBase.palette.divider,
        opacity: 0.9,
        transform: 'scale(0.92)',
        transformOrigin: 'center',
        transition: 'color 0.2s ease, transform 0.2s ease',
      },
      colorPrimary: {
        color: alpha(darkThemeBase.palette.primary.main, 0.8),
      },
      colorSecondary: {
        color: alpha(darkThemeBase.palette.secondary.main, 0.8),
      },
      fontSizeLarge: {
        fontSize: '2rem',
      },
    },
  },
}

export const darkTheme = darkThemeBase
