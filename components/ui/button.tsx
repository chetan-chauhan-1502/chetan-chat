import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition active:scale-95 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:shrink-0",
  { variants: {
      variant: {
        default: "bg-gradient-to-r from-brand to-sky text-white shadow-lg shadow-brand/30 hover:brightness-110",
        outline: "border border-input bg-card hover:bg-accent", ghost: "hover:bg-accent", destructive: "border border-input text-red-500 hover:bg-red-500/10",
      },
      size: { default: "h-10 px-4", sm: "h-9 px-3", icon: "h-10 w-10" },
    }, defaultVariants: { variant: "default", size: "default" } }
)
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild, ...p }, ref) => {
  const C = asChild ? Slot : "button"
  return <C ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...p} />
})
Button.displayName = "Button"
