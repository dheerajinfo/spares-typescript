import type { ReactNode } from "react";
import { Tooltip, TooltipButton, TooltipContent } from "@/components/Tooltip";
import { cn } from "@/utils/cn";

type ChartTooltipProps = {
  label: string;
  content: ReactNode;
  position?: "left" | "right";
  children: ReactNode;
  className?: string;
};

function ChartTooltip({
  label,
  content,
  position = "right",
  children,
  className,
}: ChartTooltipProps) {
  const positionClass =
    position === "left"
      ? "top-1/2 bottom-auto left-auto right-full -translate-y-1/2"
      : "top-1/2 bottom-auto left-full right-auto -translate-y-1/2";

  return (
    <Tooltip className={cn("h-full w-6", className)}>
      <TooltipButton
        aria-label={label}
        className="h-full w-full cursor-default rounded-none bg-transparent px-0 py-0 hover:bg-transparent"
      >
        {children}
      </TooltipButton>
      <TooltipContent
        pointer={false}
        className={`${positionClass} z-50 mx-1 rounded bg-neutral-800 px-2 py-1 text-xs text-white`}
      >
        {content}
      </TooltipContent>
    </Tooltip>
  );
}

export default ChartTooltip;
