'use client'

import { useState } from 'react'
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { usePathname } from 'next/navigation'
import { ProtectedRoute } from '../auth'
import ConsoleLayout from './console-layout/ConsoleLayout'
import GeneralLayout from './GeneralLayout'
import { ThemeProvider } from '../../contexts/ThemeProvider'
import ClientThemeProvider from './ClientThemeProvider'
import { ClientOnlyToaster } from '../toaster'
import AuthShell from './auth-layout/AuthShell'
import { processApiError } from '@/utils'

function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  // Console layout paths - authenticated/console pages
  const consoleRoutes = ['/occasions', '/settings', '/highlights']
  const isConsolePage = consoleRoutes.some((route) => pathname.startsWith(route))

  if (isConsolePage) {
    return (
      <ProtectedRoute role='user'>
        <ConsoleLayout>{children}</ConsoleLayout>
      </ProtectedRoute>
    )
  }

  const isAuthPage = pathname?.startsWith('/auth') ?? false

  if (isAuthPage) {
    return <AuthShell>{children}</AuthShell>
  }

  // General layout for landing and marketing pages
  return <GeneralLayout>{children}</GeneralLayout>
}

export default function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
          },
        },
        queryCache: new QueryCache({
          onError: async (error: any, query) => {
            if (query.meta?.errorMessage) {
              const errMsg = query.meta.errorMessage as string
              processApiError(errMsg, error)
            }

            if (error.request && (error.request.status === 401 || error.request.status === 403)) {
              window.location.reload() // using browser native features instead of next router to get a full page refresh to pick up any new deployments
            }
          },
        }),
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ClientThemeProvider>
          <ClientOnlyToaster />
          <LayoutWrapper>{children}</LayoutWrapper>
        </ClientThemeProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
