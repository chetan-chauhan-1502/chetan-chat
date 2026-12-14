"use client"
import * as React from "react"
import * as C from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
export const Checkbox = React.forwardRef<React.ElementRef<typeof C.Root>, React.ComponentPropsWithoutRef<typeof C.Root>>(({ className, ...p }, ref) => (
  <C.Root ref={ref} className={cn("peer h-4 w-4 shrink-0 rounded border border-primary data-[state=checked]:bg-primary data-[state=checked]:text-white", className)} {...p}>
    <C.Indicator className="flex items-center justify-center"><Check size={12} /></C.Indicator>
  </C.Root>
))
Checkbox.displayName = "Checkbox"
