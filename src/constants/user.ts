import {
  DatagridState,
  DeleteUserModalValues,
  UserFormSchema,
  InviteUserFormSchema,
  UserAvailabilityStatus,
  UserRole,
} from '@/types'

export const USERS_DATAGRID_STORAGE_KEY = 'users-datagrid-state'
export const USERS_DATAGRID_DEFAULT_STATE: DatagridState = {
  columns: {
    columnVisibilityModel: { 'user.id': false, 'user.createdOn': false, editActions: false },
    dimensions: {
      editActions: { width: 100 },
      'user.id': { width: 70 },
      view: { width: 150 },
      'user.firstName': { width: 150 },
      'user.lastName': { width: 150 },
      'user.displayName': { width: 150 },
      'user.email': { width: 200 },
      'user.phoneNumber': { width: 150 },
      'user.jobTitle': { width: 150 },
      'user.availabilityStatus': { width: 130 },
      'user.role': { width: 100 },
      'organization.title': { width: 400 },
      'user.isInternal': { width: 120 },
      'user.acceptedInviteOn': { width: 150 },
      'user.becameInactiveOn': { width: 150 },
    },
  },
  sorting: {
    sortModel: [{ field: 'user.firstName', sort: 'asc' }],
  },
  filter: {
    filterModel: { items: [] },
  },
  density: 'standard',
  showCellBorders: false,
  showColumnBorders: false,
}

export const USER_FORM_DEFAULT: UserFormSchema = {
  userId: undefined,
  flow: null,
  email: '',
  firstName: '',
  lastName: '',
  displayName: '',
  phoneNumber: '',
  jobTitle: '',
  availabilityStatus: null,
  role: null,
  organizations: [],
  isActive: true,
  isInternal: false,
}

export const USER_DELETE_DEFAULT: DeleteUserModalValues = {
  userId: undefined,
  userDisplayName: '',
  flow: null,
}

export const INVITE_USER_FORM_DEFAULT: InviteUserFormSchema = {
  flow: null,
  email: '',
  organizations: [],
}

export const userAvailabilityStatuses: UserAvailabilityStatus[] = ['Available', 'Unavailable']
export const userRoles: UserRole[] = ['nova', 'superadmin', 'admin', 'user']
