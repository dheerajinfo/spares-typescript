import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ToggleProps = {
  children?: ReactNode;
  className?: string;
};

function Toggle({ children, className }: ToggleProps) {
  return (
    <div className={cn("flex flex-row", className)}>
      {children}
    </div>
  );
}

export default Toggle;