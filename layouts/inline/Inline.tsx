import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type InlineProps = {
  children: ReactNode;
  gap?: string;
  className?: string;
};

function Inline({
  children,
  gap = "gap-4",
  className,
}: InlineProps) {
  return (
    <div
      className={cn(
        "flex flex-row flex-nowrap items-center",
        gap,
        className
      )}
    >
      {children}
    </div>
  );
}

export default Inline;