import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'PDFForge - All-in-One PDF Tools', description: 'Merge, split, convert PDFs - free and easy' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="text-white">{children}</body></html>
}
