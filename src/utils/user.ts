import { SerializedUser, User, UserFormSchema, ModalFlow, CreateUserDto, UpdateUserDto, UserShort } from '@/types'
import { formatPhoneNumberForUseInForm } from './phone'

export const getUserDisplayName = (user: UserShort | User): string => {
  if (user.displayName) {
    return user.displayName
  }
  const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim()
  return fullName || 'Unknown User'
}

export const getSerializedUserFromUser = (user?: User): SerializedUser | '' => {
  if (!user) {
    return ''
  }
  const orgIds = user.organizations?.map(({ id }) => id) || []
  return { id: user.id, role: user.role || 'user', orgIds, isInternal: user.isInternal }
}

export const turnUserIntoFormValues = (u: User, flow: ModalFlow): UserFormSchema => {
  return {
    userId: u.id,
    flow,
    email: u.email || '',
    firstName: u.firstName || '',
    lastName: u.lastName || '',
    displayName: u.displayName || '',
    phoneNumber: formatPhoneNumberForUseInForm(u.phoneNumber) || '',
    jobTitle: u.jobTitle || '',
    availabilityStatus: u.availabilityStatus,
    role: u.role,
    organizations: u.organizations || [],
    isActive: !u.becameInactiveOn, // if becameInactiveOn exists, user is inactive
    isInternal: u.isInternal,
  }
}

export const turnFormValuesIntoCreateUserDto = (values: UserFormSchema): CreateUserDto => {
  const { email, firstName, lastName, displayName, phoneNumber, jobTitle, availabilityStatus, role, organizations, isActive, isInternal } =
    values
  return {
    email: email.trim(),
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    displayName: displayName ? displayName.trim() : null,
    phoneNumber: formatPhoneNumberForUseInForm(phoneNumber) || null,
    jobTitle: jobTitle ? jobTitle.trim() : null,
    availabilityStatus,
    role,
    orgIds: organizations?.map((org) => org.id) || [],
    isActive,
    isInternal,
  }
}

export const turnFormValuesIntoUpdateUserDto = (values: UserFormSchema): UpdateUserDto => {
  // not allowed to update user's org ids at the time of updating user. Separate api for that
  // eslint-disable-next-line no-unused-vars
  const { orgIds, ...payload } = turnFormValuesIntoCreateUserDto(values)
  return {
    ...payload,
    userId: values.userId!,
  }
}
