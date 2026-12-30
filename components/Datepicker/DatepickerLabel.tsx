import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

interface DatepickerLabelProps {
  children: ReactNode;
  className?: string;
}

function DatepickerLabel({ children, className = "" }: DatepickerLabelProps) {
  return (
    <span className={cn("text-sm font-normal tracking-wider", className)}>
      {children}
    </span>
  );
}

export default DatepickerLabel;