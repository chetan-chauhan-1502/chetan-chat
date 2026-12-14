import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Providers } from "./providers"
export const metadata: Metadata = {
  title: "CHETAN CHAT – Connect. Chat. Communicate.",
  description: "A modern, permanent messaging platform.",
  icons: { icon: "/logo.png", shortcut: "/logo.png", apple: "/logo.png" },
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" /></head>
      <body><Providers>{children}</Providers></body>
    </html>
  )
}
