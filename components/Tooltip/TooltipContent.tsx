import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type TooltipContentProps = {
  children?: ReactNode;
  className?: string;
};

function TooltipContent({
  children,
  className,
}: TooltipContentProps) {
  return (
    <div
      className={cn(
        "absolute top-0 left-full z-50 ml-1 hidden min-w-max flex-col items-start justify-start whitespace-nowrap rounded-4 px-3 py-1 text-sm transition-opacity duration-200 group-hover:flex",
        className
      )}
    >
      {children}
    </div>
  );
}

export default TooltipContent;