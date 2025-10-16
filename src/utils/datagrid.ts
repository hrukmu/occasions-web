import { DatagridState } from '@/types'
import { DateTime } from 'luxon'
import {
  getGridNumericOperators,
  getGridStringOperators,
  GridFilterInputValue,
  GridFilterItem,
  GridFilterOperator,
} from '@mui/x-data-grid'

export const persistDatagridState = (key: string, state: DatagridState) => {
  localStorage.setItem(key, JSON.stringify(state))
}

export const loadDatagridState = (key: string, defaultState: DatagridState): DatagridState => {
  if (typeof window === 'undefined') {
    return defaultState
  }
  const storedState = localStorage.getItem(key)
  return storedState ? JSON.parse(storedState) : defaultState
}

export const persistDatagridCurrentSavedView = (key: string, savedViewName: string | null) => {
  if (!key) {
    throw new Error('Unable to persist current view, key was not provided')
  }
  if (savedViewName) {
    localStorage.setItem(`${key}:currentSavedView`, savedViewName)
  } else {
    localStorage.removeItem(`${key}:currentSavedView`)
  }
}

export const loadDatagridCurrentSavedView = (key: string): string | null => {
  if (typeof window === 'undefined') {
    return null
  }
  const storedSavedViewName = localStorage.getItem(`${key}:currentSavedView`)
  return storedSavedViewName || null
}

export const lessOrEmptyFilterNumber: GridFilterOperator = {
  label: '< or empty',
  value: 'lt_or_empty_num',
  getApplyFilterFn: (filterItem: GridFilterItem) => {
    if (!filterItem.field || !filterItem.value || !filterItem.operator) {
      return null
    }
    return (paramValue: unknown): boolean => {
      if (paramValue === null || paramValue === undefined || paramValue === '') {
        return true
      }
      return Number(paramValue) < Number(filterItem.value)
    }
  },
  InputComponent: GridFilterInputValue,
  // InputComponentProps: { type: 'number' },
}

export const lessOrEqualslOrEmptyFilterNumber: GridFilterOperator = {
  label: '<= or empty',
  value: 'lte_or_empty_num',
  getApplyFilterFn: (filterItem: GridFilterItem) => {
    if (!filterItem.field || !filterItem.value || !filterItem.operator) {
      return null
    }
    return (paramValue: unknown): boolean => {
      if (paramValue === null || paramValue === undefined || paramValue === '') {
        return true
      }
      return Number(paramValue) <= Number(filterItem.value)
    }
  },
  InputComponent: GridFilterInputValue,
}

export const moreOrEmptyFilterNumber: GridFilterOperator = {
  label: '> or empty',
  value: 'gt_or_empty_num',
  getApplyFilterFn: (filterItem: GridFilterItem) => {
    if (!filterItem.field || !filterItem.value || !filterItem.operator) {
      return null
    }
    return (paramValue: unknown): boolean => {
      if (paramValue === null || paramValue === undefined || paramValue === '') {
        return true
      }
      return Number(paramValue) > Number(filterItem.value)
    }
  },
  InputComponent: GridFilterInputValue,
}

export const moreOrEqualsOrEmptyFilter: GridFilterOperator = {
  label: '>= or empty',
  value: 'gte_or_empty',
  getApplyFilterFn: (filterItem: GridFilterItem) => {
    if (!filterItem.field || !filterItem.value || !filterItem.operator) {
      return null
    }
    return (paramValue: unknown): boolean => {
      if (paramValue === null || paramValue === undefined || paramValue === '') {
        return true
      }
      return Number(paramValue) >= Number(filterItem.value)
    }
  },
  InputComponent: GridFilterInputValue,
}

export const moreOrEqualsOrEmptyFilterNumber: GridFilterOperator = {
  label: '>= or empty',
  value: 'gte_or_empty_num',
  getApplyFilterFn: (filterItem: GridFilterItem) => {
    if (!filterItem.field || !filterItem.value || !filterItem.operator) {
      return null
    }
    return (paramValue: unknown): boolean => {
      if (paramValue === null || paramValue === undefined || paramValue === '') {
        return true
      }
      return Number(paramValue) >= Number(filterItem.value)
    }
  },
  InputComponent: GridFilterInputValue,
}

export const notEqualOrEmptyFilter: GridFilterOperator = {
  label: '!= or empty',
  value: '!=_or_empty',
  getApplyFilterFn: (filterItem: GridFilterItem) => {
    if (!filterItem.field || !filterItem.value || !filterItem.operator) {
      return null
    }
    return (paramValue: unknown): boolean => {
      if (paramValue === null || paramValue === undefined || paramValue === '') {
        return true
      }
      return Number(paramValue) != Number(filterItem.value)
    }
  },
  InputComponent: GridFilterInputValue,
}

export const notContainsOrEmptyFilter: GridFilterOperator = {
  label: 'not contains or empty',
  value: 'not_contains_or_empty',
  getApplyFilterFn: (filterItem: GridFilterItem) => {
    if (!filterItem.field || !filterItem.value || !filterItem.operator) {
      return null
    }

    return (paramValue: unknown): boolean => {
      const cellValue = String(paramValue).toLowerCase()
      const filterValue = String(filterItem.value).toLowerCase()
      return !cellValue.includes(filterValue) || cellValue.trim() === ''
    }
  },
  InputComponent: GridFilterInputValue,
}

// FILTERS

export const novaNumberFilterOperator = [
  ...getGridNumericOperators().filter((o) => o.value !== 'isAnyOf'),
  lessOrEmptyFilterNumber,
  lessOrEqualslOrEmptyFilterNumber,
  moreOrEmptyFilterNumber,
  moreOrEqualsOrEmptyFilterNumber,
  notEqualOrEmptyFilter,
]

export const novaStringFilterOperator = [...getGridStringOperators(), notContainsOrEmptyFilter]

// Common date-time formatting for datagrids
// Default format example: 23 Aug 2025 - 10:00:00 AM
export const formatDatagridDateTime = (iso?: string | null, format = 'dd LLL yyyy - hh:mm:ss a'): string => {
  if (!iso) return ''
  const dt = DateTime.fromISO(iso)
  if (!dt.isValid) return iso || ''
  return dt.toLocal().toFormat(format)
}
