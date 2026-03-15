import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'ENDIAMA E.P. | Sistemas Corporativos',
  description: 'Sistemas corporativos ENDIAMA – Empresa Nacional de Diamantes de Angola E.P.',
  icons: {
    icon: '/logo-endiama.svg',
    shortcut: '/logo-endiama.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-slate-50">
        <AuthProvider>
          {children}
        </AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0D1F3C',
              color: '#F1F5F9',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              fontSize: '13px',
            },
            success: { iconTheme: { primary: '#10B981', secondary: '#0D1F3C' } },
            error:   { iconTheme: { primary: '#EF4444', secondary: '#0D1F3C' } },
          }}
        />
      </body>
    </html>
  )
}
