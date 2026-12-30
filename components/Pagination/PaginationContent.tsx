import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type PaginationContentProps = HTMLAttributes<HTMLDivElement>;

function PaginationContent({
  className,
  children,
  ...props
}: PaginationContentProps) {
  return (
    <div className={cn("flex items-center gap-1.5", className)} {...props}>
      {children}
    </div>
  );
}

export default PaginationContent;
