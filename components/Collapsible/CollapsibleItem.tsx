import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type CollapsibleItemProps = {
  children?: ReactNode;
  className?: string;
};

function CollapsibleItem({ children, className }: CollapsibleItemProps) {
  return (
    <p className={cn("text-sm font-normal", className)}>
      {children}
    </p>
  );
}

export default CollapsibleItem;