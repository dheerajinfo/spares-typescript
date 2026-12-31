import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ChartContainerProps = {
  children: ReactNode;
  className?: string;
  minWidth?: string | number;
};

function ChartContainer({
  children,
  className,
  minWidth = "34rem",
}: ChartContainerProps) {
  return (
    <div className={cn("w-full overflow-x-auto hide-scrollbar", className)}>
      <div className="pb-2" style={{ minWidth }}>
        {children}
      </div>
    </div>
  );
}

export default ChartContainer;
