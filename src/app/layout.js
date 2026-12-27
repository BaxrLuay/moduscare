import { Balsamiq_Sans, Baloo_2, Hanken_Grotesk } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import PointerTilt from '@/components/PointerTilt'

// Headings: a rounded, hand-drawn face for warmth. Buttons, nav and labels:
// a soft rounded sans. Body copy stays in a calm, highly legible grotesque.
const display = Balsamiq_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '700'],
  display: 'swap',
})

const ui = Baloo_2({
  subsets: ['latin'],
  variable: '--font-ui',
  weight: ['500', '600', '700'],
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

export const viewport = {
  themeColor: '#f7f6f0',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" data-scroll-behavior="smooth" className={`${display.variable} ${ui.variable} ${body.variable}`}>
      <body>
        {/* Without JavaScript, scroll-reveal content must still be visible. */}
        <noscript>
          <style>{'.rv,.rv-pop{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <a href="#main" className="skip-link">Skip to content</a>
        <Nav />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <PointerTilt />
      </body>
    </html>
  )
}
