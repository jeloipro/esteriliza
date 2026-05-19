import type { Metadata, Viewport } from 'next'
import PresentationViewer from '@/components/PresentationViewer'
import './globals.css'

export const metadata: Metadata = {
  title: 'BIOXXI VB6 - Apresentação Executiva',
  description: 'Plano de Remediação e Modernização - BIOXXI VB6',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  )
}

