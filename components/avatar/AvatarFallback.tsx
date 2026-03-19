import React from "react"
import { cn } from "@/utils/cn"

interface AvatarFallbackProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  initials?: string
}

function AvatarFallback({
  initials,
  className,
  children,
  ...props
}: AvatarFallbackProps) {
  const fallbackIcon = (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 0.5C8.38071 0.5 9.5 1.61929 9.5 3C9.5 4.38071 8.38071 5.5 7 5.5C5.61929 5.5 4.5 4.38071 4.5 3C4.5 1.61929 5.61929 0.5 7 0.5Z" fill="currentColor" stroke="currentColor"/>
      <path d="M7 7.5C9.48528 7.5 11.5 9.51472 11.5 12V13.5H2.5V12C2.5 9.51472 4.51472 7.5 7 7.5Z" fill="currentColor" stroke="currentColor"/>
    </svg>
  )

  return (
    <span
      className={cn(
        "flex h-full w-full items-center justify-center",
        className
      )}
      {...props}
    >
      {children ?? initials ?? fallbackIcon}
    </span>
  )
}

export default AvatarFallback