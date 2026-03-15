import type { Metadata } from 'next'
import { PortalAuthProvider } from '@/contexts/PortalAuthContext'

export const metadata: Metadata = {
  title: 'Portal Mineiro | ENDIAMA E.P.',
  description: 'Plataforma corporativa de monitorização das operações mineiras – ENDIAMA E.P.',
  icons: { icon: '/logo-endiama.svg' },
}

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalAuthProvider>
      {children}
    </PortalAuthProvider>
  )
}
