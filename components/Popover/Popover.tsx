import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type PopoverProps = {
  children?: ReactNode;
  className?: string;
};

function Popover({ children, className }: PopoverProps) {
  return (
    <div className={cn("relative", className)}>
      {children}
    </div>
  );
}

export default Popover;