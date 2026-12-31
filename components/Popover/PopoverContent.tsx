import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type PopoverContentProps = {
  children?: ReactNode;
  className?: string;
};

function PopoverContent({ children, className }: PopoverContentProps) {
  return (
    <div
      className={cn(
        "absolute bottom-10 h-fit flex flex-col justify-start items-start gap-4 text-sm z-50 rounded-4 border border-white/10",
        className,
      )}
    >
      {children}
    </div>
  );
}

export default PopoverContent;
