import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export type TooltipPointerPosition =
  | "left-center"
  | "right-center"
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

type TooltipContentProps = {
  children?: ReactNode;
  className?: string;
  pointerPosition?: TooltipPointerPosition;
  pointer?: boolean;
};

const positionClasses: Record<TooltipPointerPosition, string> = {
  "left-center":
    "right-full top-1/2 mr-2 -translate-y-1/2 before:right-0 before:top-1/2 before:translate-x-1/2 before:-translate-y-1/2",
  "right-center":
    "left-full top-1/2 ml-2 -translate-y-1/2 before:left-0 before:top-1/2 before:-translate-x-1/2 before:-translate-y-1/2",
  "top-left":
    "bottom-full left-0 mb-2 before:bottom-0 before:left-3 before:translate-y-1/2",
  "top-center":
    "bottom-full left-1/2 mb-2 -translate-x-1/2 before:bottom-0 before:left-1/2 before:-translate-x-1/2 before:translate-y-1/2",
  "top-right":
    "bottom-full right-0 mb-2 before:bottom-0 before:right-3 before:translate-y-1/2",
  "bottom-left":
    "top-full left-0 mt-2 before:top-0 before:left-3 before:-translate-y-1/2",
  "bottom-center":
    "top-full left-1/2 mt-2 -translate-x-1/2 before:top-0 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2",
  "bottom-right":
    "top-full right-0 mt-2 before:top-0 before:right-3 before:-translate-y-1/2",
};

function TooltipContent({
  children,
  className,
  pointerPosition = "left-center",
  pointer = true,
}: TooltipContentProps) {
  return (
    <div
      className={cn(
        "absolute z-50 hidden min-w-max flex-col items-start justify-start whitespace-nowrap rounded-4 px-3 py-1 text-sm transition-opacity duration-200 group-hover:flex",
        "before:absolute before:h-2 before:w-2 before:rotate-45 before:bg-inherit before:content-['']",
        !pointer && "before:hidden",
        positionClasses[pointerPosition],
        className
      )}
    >
      {children}
    </div>
  );
}

export default TooltipContent;