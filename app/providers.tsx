"use client"
import { ThemeProvider } from "next-themes"
import { AppProvider } from "@/lib/store"
import { Toaster } from "@/components/ui/sonner"
export function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}><AppProvider>{children}<Toaster /></AppProvider></ThemeProvider>
}
