"use client"
import * as React from "react"
import * as T from "@radix-ui/react-tabs"
import { cn } from "@/lib/utils"
export const Tabs = T.Root
export const TabsList = React.forwardRef<React.ElementRef<typeof T.List>, React.ComponentPropsWithoutRef<typeof T.List>>(({ className, ...p }, ref) => <T.List ref={ref} className={cn("flex gap-2 overflow-x-auto pb-1", className)} {...p} />)
TabsList.displayName = "TabsList"
export const TabsTrigger = React.forwardRef<React.ElementRef<typeof T.Trigger>, React.ComponentPropsWithoutRef<typeof T.Trigger>>(({ className, ...p }, ref) => (
  <T.Trigger ref={ref} className={cn("flex shrink-0 items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-semibold transition data-[state=active]:border-transparent data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-brand/30", className)} {...p} />
))
TabsTrigger.displayName = "TabsTrigger"
