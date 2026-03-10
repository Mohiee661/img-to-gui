import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VisionToCode | AI SaaS',
  description: 'Convert UI screenshots into dynamic GUI code using TensorFlow AI.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Navigation Bar */}
        <nav style={{ padding: '1.5rem', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'fixed', top: 0, zIndex: 10 }}>
          <div style={{ fontWeight: 'bold', fontSize: '1.25rem', letterSpacing: '-0.05em' }}>
            <span style={{ color: 'var(--primary)' }}>Vision</span>ToCode
          </div>
          <div>
             <a href="/login" className="glass-button" style={{ marginRight: '1rem' }}>Login</a>
             <a href="/signup" className="glass-button primary">Get Started</a>
          </div>
        </nav>
        
        {/* Main Content */}
        <main style={{ marginTop: '80px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
