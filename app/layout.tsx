import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Hernan',
    template: '%s | Hernan',
  },
  description: 'Portfolio of Hernan.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-gray-950 text-white antialiased selection:bg-purple-500/30 selection:text-white sm:subpixel-antialiased">
        <div className="min-h-screen w-full">
          {children}
        </div>
      </body>
    </html>
  )
}
