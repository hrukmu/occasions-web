import type { Metadata } from 'next'
import './globals.css'
import AppProviders from '../components/layouts/AppProviders'
import { APP_NAME } from '@/utils/env'

// eslint-disable-next-line react-refresh/only-export-components
export const metadata: Metadata = {
  title: `${APP_NAME} modern infrastructure and security ops platform.`,
  description: 'Modern monitoring and security operations platform. DevSecOps, AiOps and more!',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
