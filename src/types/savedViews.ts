import * as z from 'zod'
import { CommonEntity, ModalFlow } from './common'
import { DatagridState } from './datagrid'

export interface SavedView extends CommonEntity {
  id: number
  title: string
}

export interface DeleteSavedViewDto {
  userId: number
  title: string
  datagridId: string
}

export interface CreateSavedViewDto {
  userId: number
  title: string
  datagridId: string
  state: DatagridState
}

export interface UpdateSavedViewDto extends CreateSavedViewDto {
  oldTitle: string
}

export const savedViewFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  // not visible on form
  oldTitle: z.string().optional(), // only used in case of update saved view
  datagridId: z.string().min(1, 'Datagrid id is required'),
  userId: z.number().positive('User id is required'),
  flow: z.nativeEnum(ModalFlow).nullable(),
  state: z.object({}).nullable(),
})

export type SavedViewFormSchema = z.infer<typeof savedViewFormSchema>
