import { GridDensity } from '@mui/x-data-grid'

export const cellValueCenteringStyles = {
  '& .centeredCell': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  '& .centerVertically': {
    display: 'flex',
    alignItems: 'center',
  },
  paddingTop: 0.5,
}

export const DATAGRID_DENISTY_OPTIONS: { label: string; value: GridDensity }[] = [
  { label: 'Compact density', value: 'compact' },
  { label: 'Standard density', value: 'standard' },
  { label: 'Comfortable density', value: 'comfortable' },
]

export const DATAGRID_SAVED_VIEWS_MENU_HEIGHT = 128
