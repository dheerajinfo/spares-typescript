import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type AccordionProps = {
  children: ReactNode;
  className?: string;
};

function Accordion({
  children,
  className,
}: AccordionProps) {
  return (
    <div className={cn("w-full", className)}>
      {children}
    </div>
  );
}

export default Accordion;