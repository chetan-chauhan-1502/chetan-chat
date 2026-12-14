import * as React from "react"
import { cn } from "@/lib/utils"
export const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(({ className, type, ...p }, ref) => (
  <input ref={ref} type={type} className={cn("flex h-10 w-full rounded-xl border border-input bg-card px-4 py-2 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 disabled:opacity-50", className)} {...p} />
))
Input.displayName = "Input"
