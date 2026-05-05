import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Fora da Curva | Hub de Diálogos',
  description: 'Onde o debate encontra a estratégia e o sonho encontra a ousadia. Duas gerações. Um único objetivo: tirar você do eixo comum.',
  keywords: ['podcast', 'ideias', 'cultura', 'tecnologia', 'ciência', 'comportamento', 'sociedade'],
  authors: [{ name: 'Fora da Curva' }],
  openGraph: {
    title: 'Fora da Curva | Hub de Diálogos',
    description: 'Onde o debate encontra a estratégia e o sonho encontra a ousadia.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
