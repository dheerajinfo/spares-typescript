import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type GridSize = 1 | 2 | 3 | 4 | 5 | 6;

type GridProps = {
  children: ReactNode;
  cols?: GridSize;
  rows?: GridSize;
  gap?: string;
  className?: string;
};

const colClassMap: Record<GridSize, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

const rowClassMap: Record<GridSize, string> = {
  1: "lg:grid-rows-1",
  2: "lg:grid-rows-2",
  3: "lg:grid-rows-3",
  4: "lg:grid-rows-4",
  5: "lg:grid-rows-5",
  6: "lg:grid-rows-6",
};

function Grid({
  children,
  cols = 2,
  rows,
  gap = "gap-4",
  className,
}: GridProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col lg:grid",
        colClassMap[cols],
        rows ? rowClassMap[rows] : "",
        gap,
        className
      )}
    >
      {children}
    </div>
  );
}

export default Grid;