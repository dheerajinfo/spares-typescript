import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

interface BreadcrumbSeparatorProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
}

function BreadcrumbSeparator({
  className,
  children = "/",
  ...props
}: BreadcrumbSeparatorProps) {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={cn("mx-2 text-neutral-400", className)}
      {...props}
    >
      {children}
    </span>
  );
}

export default BreadcrumbSeparator;