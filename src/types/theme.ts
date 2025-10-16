export interface ThemeContextType {
  mode: ThemeMode
  setMode: (_mode: ThemeMode) => void
  actualMode: 'light' | 'dark'
}

export type ThemeMode = 'light' | 'dark' | 'system'
