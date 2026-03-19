import React from "react"
import { cn } from "@/utils/cn"

interface BreadcrumbListProps
  extends React.HTMLAttributes<HTMLOListElement> {
    className?: string;
  }

function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return (
    <ol
      className={cn("flex items-center flex-wrap", className)}
      {...props}
    />
  )
}

export default BreadcrumbList