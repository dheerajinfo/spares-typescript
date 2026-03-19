import React from "react"
import { cn } from "@/utils/cn"

type GridProps = {
  children: React.ReactNode
  cols?: 1 | 2 | 3 | 4 | 5 | 6
  rows?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: string
  className?: string
}

function Grid({
  children,
  cols = 2,
  rows,
  gap = "gap-4",
  className,
}: GridProps) {

  const colClassMap = {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
  }

  const rowClassMap = {
    1: "lg:grid-rows-1",
    2: "lg:grid-rows-2",
    3: "lg:grid-rows-3",
    4: "lg:grid-rows-4",
    5: "lg:grid-rows-5",
    6: "lg:grid-rows-6",
  }

  return (
    <div
      className={cn(
        "flex flex-col w-full lg:grid",
        colClassMap[cols],
        rows && rowClassMap[rows],
        gap,
        className
      )}
    >
      {children}
    </div>
  )
}

export default Grid