import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type TooltipProps = {
  children?: ReactNode;
  className?: string;
};

function Tooltip({ children, className }: TooltipProps) {
  return (
    <div className={cn("relative inline-block group w-auto h-fit", className)}>
      {children}
    </div>
  );
}

export default Tooltip;