import React from "react"
import { cn } from "@/utils/cn"

interface BreadcrumbItemProps
  extends React.HTMLAttributes<HTMLLIElement> {
    className?: string;
  }

function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return (
    <li
      className={cn("inline-flex items-center", className)}
      {...props}
    />
  )
}

export default BreadcrumbItem