import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type HovercardContentProps = {
  children: ReactNode;
  className?: string;
};

function HovercardContent({ children, className }: HovercardContentProps) {
  return (
    <div
      className={cn(
        "absolute z-50 hidden flex-col group-hover:flex top-full left-0 mt-2 w-fit p-4 bg-white border border-neutral-200 rounded-lg shadow-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}

export default HovercardContent;
