import React from "react"
import { Link, type LinkProps } from "react-router-dom"
import { cn } from "@/utils/cn"

interface BreadcrumbLinkProps extends LinkProps {
  className?: string
}

function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return (
    <Link
      className={cn(
        "transition-colors hover:text-black",
        className
      )}
      {...props}
    />
  )
}

export default BreadcrumbLink