import { UserRole, userTypeHierarchy } from '@/types'

export const checkIfUserHasRequiredRole = (requiredRole: UserRole, userRole: UserRole = 'user'): boolean => {
  const requiredRoleIndex = userTypeHierarchy.indexOf(requiredRole)
  const userRoleIndex = userTypeHierarchy.indexOf(userRole)
  if (requiredRoleIndex === -1 || userRoleIndex === -1) {
    return false
  }
  return userRoleIndex <= requiredRoleIndex
}
