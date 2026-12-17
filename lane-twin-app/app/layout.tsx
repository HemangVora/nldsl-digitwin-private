import type { Metadata } from 'next'
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'

const sans = Space_Grotesk({ variable: '--sans', subsets: ['latin'] })
const mono = JetBrains_Mono({ variable: '--mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Lane Twin by JediSense',
  description: 'A digital twin of condition-sensitive cargo across cold stores, roads and air cargo',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
