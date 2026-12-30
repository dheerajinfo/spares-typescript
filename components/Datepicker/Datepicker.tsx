import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

interface DatepickerProps {
  children: ReactNode;
  className?: string;
}

function Datepicker({ children, className = "" }: DatepickerProps) {
  return (
        <div className={cn(className)}>
            {children}
        </div>
  );
}

export default Datepicker;