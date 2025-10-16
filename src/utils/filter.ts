import { Expression, ExpressionConditionType, ExpressionOperator } from '@/types'
import { GridFilterItem, GridFilterModel, GridSortModel } from '@mui/x-data-grid'
import { DateTime } from 'luxon'

export const wrapEachFieldIntoDoubleQuotes = (sortModel?: GridSortModel) => {
  if (!sortModel) {
    return []
  }
  const formattedSortModel = sortModel.map((sortModelItem) => {
    return { ...sortModelItem, field: sortModelItem.field.replace(/\w+/g, '"$&"') }
  })
  return formattedSortModel
}

const getConditionType = (datagridFilter: GridFilterModel) => {
  if (!datagridFilter.items?.length || datagridFilter.items.length === 1) {
    return undefined
  }
  if (datagridFilter.items.length > 1 && !datagridFilter.logicOperator) {
    console.log("GOT MULTIPLE DATAGRID FILTERS BUT NO DATAGRID LINK OPERATOR. SETTING LINK OPERATOR TO 'AND'")
    return 'AND'
  }
  return datagridFilter.logicOperator?.toUpperCase() as ExpressionConditionType
}

const getValue = (item: GridFilterItem) => {
  const { field, value } = item
  if (field.includes('.createdOn') && value && DateTime.fromISO(value).isValid) {
    const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    const dt = DateTime.fromISO(value, { zone: localTimezone })
    const utcDate = dt.toUTC().toJSDate()
    return utcDate.toISOString()
  }
  return value
}

export const turnDatagridFilterIntoExpressions = (datagridFilter: GridFilterModel): Expression[] => {
  const expressions: Expression[] = []
  datagridFilter.items?.forEach((item) => {
    const conditionType = getConditionType(datagridFilter)
    const operator = item.operator as ExpressionOperator
    const isValueNeeded =
      operator !== 'isEmpty' &&
      operator !== 'isNotEmpty' &&
      operator !== 'true_or_empty' &&
      operator !== 'false_or_empty' &&
      operator !== 'isInCurrentCalendarYear' &&
      operator !== 'isNotInCurrentCalendarYear'

    const isColumnNumberAndEmpty =
      (operator === '!=' ||
        operator === '<=' ||
        operator === '>=' ||
        operator === '=' ||
        operator === '<' ||
        operator === '>' ||
        operator === 'gt_or_empty_num' ||
        operator === 'lt_or_empty_num' ||
        operator === 'gte_or_empty_num' ||
        operator === 'lt_days_ago' ||
        operator === 'gt_days_ago' ||
        operator === 'lt_days_in_future' ||
        operator === 'lt_days_ago_or_empty' ||
        operator === 'gt_days_ago_or_empty' ||
        operator === 'gt_days_in_future' ||
        operator === 'gt_days_in_future_or_empty' ||
        operator === 'count_gt' ||
        operator === 'count_lt' ||
        operator === 'count_is' ||
        operator === 'count_more_than' ||
        operator === 'count_less_than' ||
        operator === 'count_equals' ||
        operator === 'count_gth' ||
        operator === 'count_lth' ||
        operator === 'count_eq' ||
        operator === 'must_all' ||
        operator === 'lte_or_empty_num') &&
      item.value === ''

    if (
      (item.value === undefined || isColumnNumberAndEmpty || (Array.isArray(item.value) && !item.value.length)) &&
      isValueNeeded
    ) {
      // if value is needed and the value is not supplied yet, we are not going to add this item to array
      return
    }
    if (!item.field) {
      return
    }

    // handle special case for 'is' operator
    if (item.value === 'any' && item.operator === 'is') {
      // if value is 'any' and operator is 'is', we are not going to add this item to array
      return
    }

    const category = item.field.replace(/\w+/g, '"$&"')
    const expression = {
      category,
      operator,
      value: getValue(item),
      conditionType,
    }
    expressions.push(expression)
  })

  return expressions
}
