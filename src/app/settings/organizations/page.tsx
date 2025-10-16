'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export default function OrganizationsPage() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Only redirect if we're at the exact /settings/organizations path
    // This prevents redirecting dynamic routes like /settings/organizations/123
    if (pathname === '/settings/organizations') {
      router.replace('/settings?tab=organizations')
    }
  }, [router, pathname])

  return null
}
