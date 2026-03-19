import React from "react"
import { cn } from "@/utils/cn"

interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

function Stack({ children, className, ...props }: StackProps) {
  return (
    <div className={cn("flex flex-col", className)} {...props}>
      {children}
    </div>
  )
}

export default Stack