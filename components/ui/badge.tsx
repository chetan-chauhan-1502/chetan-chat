import * as React from "react"
import { cn } from "@/lib/utils"
export const Badge = ({ className, ...p }: React.HTMLAttributes<HTMLSpanElement>) => <span className={cn("inline-flex items-center rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white", className)} {...p} />
