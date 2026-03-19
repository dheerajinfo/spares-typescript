import React from "react"
import { cn } from "@/utils/cn"

interface BreadcrumbPageProps
  extends React.HTMLAttributes<HTMLSpanElement> {
    className?: string;
  }

function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      aria-current="page"
      className={cn("font-medium text-black", className)}
      {...props}
    />
  )
}

export default BreadcrumbPage