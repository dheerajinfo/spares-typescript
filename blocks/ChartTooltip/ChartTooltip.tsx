import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";

type ChartTooltipProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

function ChartTooltip({ children, className, style }: ChartTooltipProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute z-50 rounded bg-neutral-800 px-2 py-1 text-xs text-white whitespace-nowrap",
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}

export default ChartTooltip;
