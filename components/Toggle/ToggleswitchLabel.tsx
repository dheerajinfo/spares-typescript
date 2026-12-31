import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ToggleSwitchLabelProps = {
  children?: ReactNode;
  className?: string;
};

function ToggleSwitchLabel({
  children,
  className,
}: ToggleSwitchLabelProps) {
  return <p className={cn(className)}>{children}</p>;
}

export default ToggleSwitchLabel;