import * as React from "react"
import { cn } from "@/lib/utils"

const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "secondary" | "outline" }
>(({ className, variant = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
      variant === "default" && "bg-sky-100 text-sky-800 border border-sky-200",
      variant === "secondary" && "bg-stone-100 text-stone-700",
      variant === "outline" && "border border-stone-200 text-stone-600",
      className
    )}
    {...props}
  />
))
Badge.displayName = "Badge"

export { Badge }
