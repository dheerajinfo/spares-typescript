import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type HovercardProps = {
  children: ReactNode;
  className?: string;
};

function Hovercard({ children, className }: HovercardProps) {
  return (
    <div className={cn("relative inline-block group", className)}>
      {children}
    </div>
  );
}

export default Hovercard;
