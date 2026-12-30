import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type InlineProps = {
  children: ReactNode;
  className?: string; 
}; 

function Inline({children, className}: InlineProps) {
  return (
    <div className={cn("flex flex-row items-center gap-3", className)}>
        {children}
    </div>
  );
}

export default Inline;