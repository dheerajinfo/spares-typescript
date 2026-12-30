import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type TraceProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

function Trace({ className, children, ...props }: TraceProps) {
  return (
    <div
      role="list"
      className={cn("flex w-full flex-col gap-0", className)}
      {...props}
    >
      {children}
    </div>
  );
}

Trace.displayName = "Trace";

export default Trace;
