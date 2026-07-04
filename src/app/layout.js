import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google'
import './globals.css'
import Providers from '@/components/Providers'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['600', '700', '800'],
  display: 'swap',
})

const body = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata = {
  title: 'Modus Care – NDIS Support Services',
  description:
    'Person-centred NDIS support services helping participants live their best lives across Victoria.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
