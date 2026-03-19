import { cn } from "@/utils/cn"
import { cva, type VariantProps } from "class-variance-authority"
import React from "react"

const badgeVariants = cva(
  "font-normal rounded-md inline-flex items-center justify-center gap-2",
  {
    variants: {
      variant: {
        default: "bg-neutral-700 text-white",
        text: "bg-transparent text-neutral-900 px-0",
        capsule: "rounded-full bg-neutral-700 text-white",
        outline: "border border-neutral-900",
        icon: "bg-neutral-900 text-white px-0",
        indicator: "bg-neutral-900 rounded-full p-0",
      },

      size: {
        sm: "h-5 px-2 text-xs",
        md: "h-6 px-3 text-sm",
        lg: "h-8 px-4 text-base",
      },
    },

    compoundVariants: [
      {
        variant: "indicator",
        size: "sm",
        className: "w-1 h-1 px-0",
      },
      {
        variant: "indicator",
        size: "md",
        className: "w-2 h-2 px-0",
      },
      {
        variant: "indicator",
        size: "lg",
        className: "w-3 h-3 px-0",
      },
    ],

    defaultVariants: {
      variant: "default",
      size: "sm",
    },
  }
)

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children?: React.ReactNode
  className?: string
}

function Badge({ children, className, variant, size }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)}>
      {children}
    </span>
  )
}

export default Badge