import React from 'react'
import { cn } from '@/utils/cn'

type ClusterProps = {
  children: React.ReactNode
  className?: string
}

function Cluster({ children, className }: ClusterProps) {
  return (
    <div className={cn("flex flex-row flex-wrap", className)}>
      {children}
    </div>
  )
}

export default Cluster