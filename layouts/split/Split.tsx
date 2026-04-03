import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type SplitSize = 1 | 2 | 3 | 4 | 5 | 6;

type SplitProps = {
  children: ReactNode;
  cols?: SplitSize;
  className?: string;
};

const colClassMap: Record<SplitSize, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

function Split({
  children,
  cols = 2,
  className,
}: SplitProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col lg:grid",
        colClassMap[cols],
        className
      )}
    >
      {children}
    </div>
  );
}

export default Split;