import { CommonEntity } from './common'
import { OrganizationShort } from './organization'

export enum OccasionStatus {
  Draft = 'Draft',
  Published = 'Published',
  Cancelled = 'Cancelled',
  Completed = 'Completed',
}

export enum OccasionAttendanceStatus {
  Invited = 'Invited',
  Going = 'Going',
  Maybe = 'Maybe',
  NotGoing = 'NotGoing',
}

export const occasionStatuses: OccasionStatus[] = [
  OccasionStatus.Draft,
  OccasionStatus.Published,
  OccasionStatus.Cancelled,
  OccasionStatus.Completed,
]

export const occasionAttendanceStatuses: OccasionAttendanceStatus[] = [
  OccasionAttendanceStatus.Invited,
  OccasionAttendanceStatus.Going,
  OccasionAttendanceStatus.Maybe,
  OccasionAttendanceStatus.NotGoing,
]

export interface OccasionAttendee {
  id: number
  userId: number
  occasionId: number
  status: OccasionAttendanceStatus
  user: {
    id: number
    firstName: string
    lastName: string
    displayName?: string
    email: string
    avatar?: string
  }
  respondedOn?: string
}

export interface Occasion extends CommonEntity {
  id: number
  title: string
  description?: string
  startTime: string
  endTime?: string
  timezone: string
  coverImage?: string
  location?: string
  addressName?: string | null
  addressStreetOne?: string | null
  addressStreetTwo?: string | null
  addressCity?: string | null
  addressState?: string | null
  addressZip?: string | null
  addressCountry?: string | null
  isVirtual: boolean
  virtualMeetingUrl?: string
  status: OccasionStatus
  maxAttendees?: number
  isPrivate: boolean
  organizationId: number
  organizer: OrganizationShort
  coOrganizers?: OrganizationShort[]
  attendees?: OccasionAttendee[]
  tags?: string[]
}

export interface OccasionShort {
  id: number
  title: string
  startTime: string
  endTime?: string
  timezone: string
  coverImage?: string
  location?: string
  addressName?: string | null
  addressStreetOne?: string | null
  addressStreetTwo?: string | null
  addressCity?: string | null
  addressState?: string | null
  addressZip?: string | null
  addressCountry?: string | null
  isVirtual: boolean
  status: OccasionStatus
  organizer: OrganizationShort
}

export interface OccasionsWithCount {
  occasions: Occasion[]
  totalCount: number
}

export interface OccasionSection {
  date: string
  weekday: string
  occasions: Occasion[]
}

export interface OccasionFormSchema {
  occasionId?: number
  flow: 'Create' | 'Update' | null
  title: string
  description?: string
  startTime: string
  endTime?: string
  timezone: string
  coverImage?: string
  location?: string
  addressName?: string | null
  addressStreetOne?: string | null
  addressStreetTwo?: string | null
  addressCity?: string | null
  addressState?: string | null
  addressZip?: string | null
  addressCountry?: string | null
  isVirtual: boolean
  virtualMeetingUrl?: string
  status: OccasionStatus | null
  maxAttendees?: number
  isPrivate: boolean
  organizationId?: number
  coOrganizerIds?: number[]
  tags?: string[]
}

export interface CreateOccasionDto {
  title: string
  description?: string
  startTime: string
  endTime?: string
  timezone: string
  coverImage?: string
  location?: string
  addressName?: string | null
  addressStreetOne?: string | null
  addressStreetTwo?: string | null
  addressCity?: string | null
  addressState?: string | null
  addressZip?: string | null
  addressCountry?: string | null
  isVirtual: boolean
  virtualMeetingUrl?: string
  status: OccasionStatus
  maxAttendees?: number
  isPrivate: boolean
  organizationId: number
  coOrganizerIds?: number[]
  tags?: string[]
}

export interface UpdateOccasionDto {
  occasionId: number
  title?: string
  description?: string
  startTime?: string
  endTime?: string
  timezone?: string
  coverImage?: string
  location?: string
  addressName?: string | null
  addressStreetOne?: string | null
  addressStreetTwo?: string | null
  addressCity?: string | null
  addressState?: string | null
  addressZip?: string | null
  addressCountry?: string | null
  isVirtual?: boolean
  virtualMeetingUrl?: string
  status?: OccasionStatus
  maxAttendees?: number
  isPrivate?: boolean
  coOrganizerIds?: number[]
  tags?: string[]
}

export interface DeleteOccasionModalValues {
  occasionId?: number
  occasionTitle: string
  flow: 'Delete' | null
}

export interface OccasionFilters {
  organizationIds?: number[]
  status?: OccasionStatus[]
  startDate?: string
  endDate?: string
  isVirtual?: boolean
  search?: string
}

export interface UpdateAttendanceDto {
  occasionId: number
  status: OccasionAttendanceStatus
}
