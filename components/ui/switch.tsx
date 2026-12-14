"use client"
import * as React from "react"
import * as S from "@radix-ui/react-switch"
import { cn } from "@/lib/utils"
export const Switch = React.forwardRef<React.ElementRef<typeof S.Root>, React.ComponentPropsWithoutRef<typeof S.Root>>(({ className, ...p }, ref) => (
  <S.Root ref={ref} className={cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition data-[state=checked]:bg-primary data-[state=unchecked]:bg-slate-300 dark:data-[state=unchecked]:bg-white/20", className)} {...p}>
    <S.Thumb className="block h-5 w-5 rounded-full bg-white shadow transition data-[state=checked]:translate-x-5" />
  </S.Root>
))
Switch.displayName = "Switch"
