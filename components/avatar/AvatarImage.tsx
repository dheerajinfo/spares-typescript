import React, { useState } from "react"
import { cn } from "@/utils/cn"

interface AvatarImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
    className?: "string";
  }

function AvatarImage({ className, ...props }: AvatarImageProps) {
  const [error, setError] = useState(false)

  if (error) return null

  return (
    <img
      className={cn("aspect-square h-full w-full object-cover", className)}
      onError={() => setError(true)}
      {...props}
    />
  )
}

export default AvatarImage