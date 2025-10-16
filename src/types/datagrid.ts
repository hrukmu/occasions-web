import { GridColumnsInitialState, GridDensity, GridFilterInitialState, GridSortingInitialState } from '@mui/x-data-grid'

export interface DatagridState {
  columns: GridColumnsInitialState
  sorting: GridSortingInitialState
  filter: GridFilterInitialState
  density: GridDensity
  showCellBorders: boolean
  showColumnBorders: boolean
}

export interface DatagridPaginationModel {
  page: number
  pageSize: number
}
