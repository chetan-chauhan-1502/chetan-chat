"use client"
import { Toaster as S } from "sonner"
import { useTheme } from "next-themes"
export const Toaster = () => { const { resolvedTheme } = useTheme(); return <S theme={resolvedTheme === "dark" ? "dark" : "light"} position="top-right" richColors /> }
