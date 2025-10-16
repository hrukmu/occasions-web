import { useCurrentUser } from '@/apis'
import { UserRole } from '@/types'
import { checkIfUserHasRequiredRole } from '@/utils'

interface FeatureFlagProps {
  requiredRole?: UserRole
  isInternalOnly?: boolean
  children: React.ReactNode
}

export const FeatureFlag: React.FC<FeatureFlagProps> = ({ requiredRole, isInternalOnly, children }) => {
  const { data: currentUser, isLoading } = useCurrentUser()

  if (isLoading || !currentUser) {
    return null
  }

  if (requiredRole && !checkIfUserHasRequiredRole(requiredRole, currentUser.role)) {
    return null
  }

  if (isInternalOnly && !currentUser.isInternal) {
    return null
  }

  return <>{children}</>
}
