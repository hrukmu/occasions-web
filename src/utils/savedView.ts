import { CreateSavedViewDto, DatagridState, SavedViewFormSchema, UpdateSavedViewDto } from '@/types'
import { processApiError } from './toast'

export const turnFormValuesIntoCreateSavedViewDto = (values: SavedViewFormSchema, userId: number): CreateSavedViewDto => {
  return {
    title: values.title.trim(),
    datagridId: values.datagridId,
    state: values.state as DatagridState,
    userId,
  }
}

export const turnFormValuesIntoUpdateSavedViewDto = (values: SavedViewFormSchema, userId: number): UpdateSavedViewDto => {
  if (!values.oldTitle) {
    const err = new Error('Old title was not provided')
    processApiError('Unable to update saved view', err)
    throw err
  }
  const payload = turnFormValuesIntoCreateSavedViewDto(values, userId)
  return {
    ...payload,
    oldTitle: values.oldTitle,
  }
}
