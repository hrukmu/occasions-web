import { GridSortModel } from '@mui/x-data-grid'
import * as z from 'zod'
import { CommonEntity, ModalDeleteFlow, ModalFlow, UserShort } from '.'
import { Expression } from './filter'

export interface Organization extends CommonEntity {
  id: number
  title: string
  status: OrganizationStatus | null
  websiteUrl: string | null
  hqStreetAddressOne: string | null
  hqStreetAddressTwo: string | null
  hqCity: string | null
  hqProvince: string | null
  hqZipCode: string | null
  hqCountry: string | null
  hqPhoneNumber: string | null
  description: string | null
  notes: string | null
  users?: UserShort[] | null
}

export const organizationShortSchema = z.object({
  id: z.number(),
  title: z.string(),
})

export type OrganizationShort = z.infer<typeof organizationShortSchema>

export interface OrganizationsWithCount {
  organizations: Organization[]
  totalCount: number
}

export interface CreateOrganizationDto {
  title: string
  description: string | null
  notes: string | null
  websiteUrl: string | null
  hqStreetAddressOne: string | null
  hqStreetAddressTwo: string | null
  hqCity: string | null
  hqProvince: string | null
  hqZipCode: string | null
  hqCountry: string | null
  hqPhoneNumber: string | null
  status: OrganizationStatus | null
}

export interface GetOrganizationsDto {
  sortModel: GridSortModel
  expressions: Expression[]
  limit?: number
  offset?: number
  orgIds: number[]
  searchText?: string
}

export interface UpdateOrganizationDto extends Omit<CreateOrganizationDto, 'title'> {
  title?: string
  orgId: number
}

export interface DeleteOrganizationDto {
  orgId: number
}

export interface DeleteOrganizationModalValues {
  orgId?: number
  orgTitle?: string
  flow: ModalDeleteFlow
}

/* eslint-disable no-unused-vars */
export enum OrganizationStatus {
  Active = 'Active',
  Inactive = 'Inactive',
}
/* eslint-enable no-unused-vars */

export const organizationStatusValues: OrganizationStatus[] = [OrganizationStatus.Active, OrganizationStatus.Inactive]

export const organizationFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  notes: z.string().optional(),
  status: z.nativeEnum(OrganizationStatus).nullable(),
  hqPhoneNumber: z.string().optional(),
  websiteUrl: z.string().optional(),
  hqStreetAddressOne: z.string().optional(),
  hqStreetAddressTwo: z.string().optional(),
  hqCity: z.string().optional(),
  hqProvince: z.string().optional(),
  hqZipCode: z.string().optional(),
  hqCountry: z.string().optional(),
  // not visible on form
  flow: z.nativeEnum(ModalFlow).nullable(),
  orgId: z.number().optional(),
})

export type OrganizationFormSchema = z.infer<typeof organizationFormSchema>

export interface AddOrgsToEntityDto {
  id: number
  orgIds: number[]
}

export interface RemoveOrgFromEntityDto {
  id: number
  orgId: number
}
