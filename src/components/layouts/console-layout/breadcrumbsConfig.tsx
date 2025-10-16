import { useOrganization, useUser } from '@/apis'

interface MatchParams {
  pathname: string
  params: Record<string, string>
}

export const DynamicOrganizationBreadcrumb = ({ match }: { match: MatchParams }) => {
  const orgId = parseInt(match.params.id, 10)
  const shouldEnableApi = Boolean(orgId && !isNaN(orgId))
  const { data: organization } = useOrganization(orgId, shouldEnableApi)

  if (!shouldEnableApi) {
    return 'Organization Details'
  }

  return organization?.title || `Organization ${orgId}`
}

export const DynamicUserBreadcrumb = ({ match }: { match: MatchParams }) => {
  const userId = parseInt(match.params.id, 10)
  const shouldEnableApi = Boolean(userId && !isNaN(userId))
  const { data: user } = useUser(userId, shouldEnableApi)

  if (!shouldEnableApi) {
    return 'User Details'
  }

  if (user) {
    if (user.displayName) {
      return user.displayName
    }
    if (user.firstName || user.lastName) {
      return `${user.firstName || ''} ${user.lastName || ''}`.trim()
    }
    return user.email || `User ${userId}`
  }

  return `User ${userId}`
}
