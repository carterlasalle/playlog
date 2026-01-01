import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-violet-600/20 text-violet-400 border border-violet-500/30",
        secondary: "bg-zinc-800 text-zinc-300 border border-zinc-700",
        destructive: "bg-red-600/20 text-red-400 border border-red-500/30",
        success: "bg-green-600/20 text-green-400 border border-green-500/30",
        warning: "bg-yellow-600/20 text-yellow-400 border border-yellow-500/30",
        outline: "border border-zinc-600 text-zinc-400",
        playing: "bg-blue-600/20 text-blue-400 border border-blue-500/30",
        completed: "bg-green-600/20 text-green-400 border border-green-500/30",
        backlog: "bg-zinc-600/20 text-zinc-400 border border-zinc-500/30",
        paused: "bg-yellow-600/20 text-yellow-400 border border-yellow-500/30",
        dropped: "bg-red-600/20 text-red-400 border border-red-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
