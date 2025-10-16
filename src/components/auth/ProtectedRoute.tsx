'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAuth } from '@/hooks'
import { UserRole } from '@/types'
import { checkIfUserHasRequiredRole } from '@/utils'

interface ProtectedRouteProps {
  children: React.ReactNode
  role: UserRole
}

export const ProtectedRoute = ({ children, role }: ProtectedRouteProps) => {
  const { user, isLoading, isAuthenticated, isSuccess } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isSuccess && !isAuthenticated) {
      // User is not authenticated, redirect to login
      return router.replace('/auth/login')
    }

    if (isSuccess && isAuthenticated && user) {
      // User is authenticated, check if they have the required role
      if (!user.role || !checkIfUserHasRequiredRole(role, user.role)) {
        return router.replace('/auth/login')
      }
    }
  }, [user, isLoading, isAuthenticated, isSuccess, role, router])

  if (isLoading) {
    return <div>Loading...</div>
  }

  // Don't render children if user is not authenticated
  if (!isAuthenticated || !user) {
    return null
  }

  // Check role before rendering
  if (!user.role || !checkIfUserHasRequiredRole(role, user.role)) {
    return null
  }

  return <>{children}</>
}
