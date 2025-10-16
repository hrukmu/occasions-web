import { DatagridPaginationModel } from '@/types'

export const DEFAULT_DATAGRID_ROWS = 50

export const DEFAULT_DATAGRID_PAGINATION: DatagridPaginationModel = {
  page: 0,
  pageSize: DEFAULT_DATAGRID_ROWS,
}

export const DATAGRID_PAGE_SIZE_OPTIONS = [50, 100]
