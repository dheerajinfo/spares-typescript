import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type LineChartContainerProps = {
  children: ReactNode;
  className?: string;
  minWidth?: string | number;
};

function LineChartContainer({ children, className, minWidth = "34rem" }: LineChartContainerProps) {
  return (
    <div className={cn("w-full overflow-x-auto hide-scrollbar", className)}>
      <div className="pb-2 pr-6" style={{ minWidth }}>
        {children}
      </div>
    </div>
  );
}

export default LineChartContainer;
