import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ToggleswitchLabelProps = {
  children?: ReactNode;
  className?: string;
};

function ToggleswitchLabel({
  children,
  className,
}: ToggleswitchLabelProps) {
  return (
    <p className={cn(className)}>
      {children}
    </p>
  );
}

export default ToggleswitchLabel;