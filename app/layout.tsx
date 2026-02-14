import Script from 'next/script';
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Adopta un Amigo Peludo',
  description: 'Encuentra tu nuevo compañero canino'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="py-8">
              <h1 className="text-4xl font-bold text-gray-900 text-center">Adopta un Perrito</h1>
            </header>
            {children}
            <footer className="text-center py-8 text-gray-600">
              © {new Date().getFullYear()} Adopciones de Perritos
            </footer>
          </div>
        </div>
      <Script src="/__inspector__.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
