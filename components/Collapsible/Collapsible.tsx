import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type CollapsibleProps = {
  children?: ReactNode;
  className?: string;
};

function Collapsible({ children, className }: CollapsibleProps) {
  return (
    <div className={cn("flex flex-col w-fit", className)}>
      {children}
    </div>
  );
}

export default Collapsible;