'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export default function UsersPage() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Only redirect if we're at the exact /settings/users path
    // This prevents redirecting dynamic routes like /settings/users/123
    if (pathname === '/settings/users') {
      router.replace('/settings?tab=users')
    }
  }, [router, pathname])

  return null
}
