import React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/utils/cn"

const avatarVariants = cva(
  "relative flex shrink-0 overflow-hidden rounded-full items-center justify-center bg-neutral-000",
  {
    variants: {
      size: {
        sm: "w-6 h-6 text-xs font-normal",   
        md: "w-9 h-9 text-sm font-normal",   
        lg: "w-12 h-12 text-tiny font-normal", 
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {}

function Avatar({ className, size, ...props }: AvatarProps) {
  return (
    <div
      className={cn(avatarVariants({ size }), className)}
      {...props}
    />
  )
}

export default Avatar