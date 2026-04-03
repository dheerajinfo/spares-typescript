import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";

type StackProps =
  HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
  };

function Stack({
  children,
  className,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Stack;