import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PawMart - Find Your Perfect Pet',
  description: 'The trusted marketplace for finding and adopting pets from verified breeders and shelters',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
