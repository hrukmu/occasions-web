export type ExpressionOperator =
  | '='
  | '=='
  | 'equals'
  | 'is'
  | '!='
  | 'not'
  | 'in'
  | 'isAnyOf'
  | 'not_in'
  | 'lt'
  | 'lte'
  | '<'
  | '<='
  | 'before'
  | 'onOrBefore'
  | 'gt'
  | 'gte'
  | '>'
  | '>='
  | 'after'
  | 'lt_days_ago'
  | 'gt_days_ago'
  | 'lt_days_ago_or_empty'
  | 'gt_days_ago_or_empty'
  | 'lt_days_in_future'
  | 'gt_days_in_future_or_empty'
  | 'gt_days_in_future'
  | 'onOrAfter'
  | 'contains'
  | 'doesNotContain'
  | 'doesNotEqual'
  | 'starts_with'
  | 'startsWith'
  | 'not_starts_with'
  | 'ends_with'
  | 'endsWith'
  | 'not_ends_with'
  | 'isEmpty'
  | 'isNotEmpty'
  | 'true_or_empty'
  | 'false_or_empty'
  | 'between'
  | 'isInCurrentCalendarYear'
  | 'isNotInCurrentCalendarYear'
  | 'lt_or_empty_num'
  | 'lte_or_empty_num'
  | 'gt_or_empty_num'
  | 'gte_or_empty_num'
  | 'count_gt'
  | 'count_lt'
  | 'count_is'
  | 'all_of'
  | 'count_more_than'
  | 'count_less_than'
  | 'count_equals'
  | 'count_gth'
  | 'count_lth'
  | 'count_eq'
  | 'must_all'

export type ExpressionConditionType = 'AND' | 'OR' | null | undefined

export class Expression {
  conditionType?: ExpressionConditionType

  category?: string | null | undefined

  operator?: ExpressionOperator | null | undefined

  value?: string | number | null | string[] | number[] | undefined | boolean

  expressions?: Expression[] | null | undefined
}
