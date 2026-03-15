import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'

export const metadata: Metadata = {
  title: 'Sistema de Avaliação de Desempenho 360° | ENDIAMA E.P.',
  description: 'Sistema de Avaliação de Desempenho 360° – ENDIAMA, Empresa Nacional de Diamantes de Angola E.P.',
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
      </body>
    </html>
  )
}
