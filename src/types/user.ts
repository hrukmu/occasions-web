import { GridSortModel } from '@mui/x-data-grid'
import * as z from 'zod'
import {
  OrganizationShort,
  CommonEntity,
  SavedViewFormSchema,
  Expression,
  ModalDeleteFlow,
  ModalFlow,
  organizationShortSchema,
} from '.'

const userRoleSchema = z.enum(['user', 'admin', 'superadmin', 'nova'])
export type UserRole = z.infer<typeof userRoleSchema>

export interface SerializedUser {
  id: number
  role: UserRole
  orgIds: number[]
  isInternal: boolean
}

export interface User extends CommonEntity {
  id: number
  email: string | null
  firstName: string | null
  lastName: string | null
  displayName: string | null
  phoneNumber: string | null
  jobTitle: string | null
  availabilityStatus: UserAvailabilityStatus
  acceptedInviteOn: string | null
  becameInactiveOn: string | null
  role: UserRole | null
  organizations: OrganizationShort[] | null
  savedViews: SavedViewFormSchema[] | null
  isInternal: boolean
}

const userAvailabilitySchema = z.enum(['Available', 'Unavailable'])
export type UserAvailabilityStatus = z.infer<typeof userAvailabilitySchema> | null

export type UserShort = Pick<User, 'id' | 'firstName' | 'lastName' | 'displayName' | 'organizations'>

export interface UsersWithCount {
  users: User[]
  totalCount: number
}

export interface CreateFirstUserDto extends Pick<CreateUserDto, 'email' | 'firstName' | 'lastName'> {
  password: string
  displayName: string
}

export interface UpdateUserDto extends Omit<CreateUserDto, 'email' | 'firstName' | 'lastName' | 'password' | 'orgIds'> {
  email?: string
  firstName?: string
  lastName?: string
  userId: number
}

export interface CreateUserDto {
  email: string
  firstName: string
  lastName: string
  displayName: string | null
  phoneNumber: string | null
  jobTitle: string | null
  role: UserRole | null
  availabilityStatus: UserAvailabilityStatus
  orgIds: number[]
  isActive: boolean
  isInternal: boolean
}

export interface SignInUserWithEmailDto {
  email: string
  password: string
}

export interface ResetPasswordDto {
  token: string
  newPassword: string
  newPasswordConfirmation: string
}

export interface ForgotPasswordDto {
  email: string
}

export interface VerificationCodeDto {
  email: string
  authCode: string
  password: string
}

export const userTypeHierarchy: UserRole[] = ['nova', 'superadmin', 'admin', 'user']

export interface DeleteUserModalValues {
  userId: number | undefined
  userDisplayName: string
  flow: ModalDeleteFlow
}

export interface GetUsersDto {
  orgIds: number[]
  sortModel: GridSortModel
  expressions: Expression[]
  offset: number
  limit: number
  searchText?: string
  shouldShowInternalUsers?: boolean
}

export interface DeleteUserDto {
  userId: number
}

export interface InviteUserDto {
  email: string
  orgIds: number[]
}

export const userFormSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  displayName: z.string().nullable(),
  phoneNumber: z.string().nullable(),
  jobTitle: z.string().nullable(),
  availabilityStatus: userAvailabilitySchema.nullable(),
  role: userRoleSchema.nullable(),
  organizations: z.array(organizationShortSchema).min(1, 'At least one organization is required'),
  isActive: z.boolean(),
  isInternal: z.boolean(),
  // not visible on form
  userId: z.number().optional(),
  flow: z.nativeEnum(ModalFlow).nullable(),
})

export type UserFormSchema = z.infer<typeof userFormSchema>

export const inviteUserFormSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  organizations: z.array(organizationShortSchema).min(1, 'At least one organization is required'),
  // not visible on form
  flow: z.nativeEnum(ModalFlow).nullable(),
})

export type InviteUserFormSchema = z.infer<typeof inviteUserFormSchema>
