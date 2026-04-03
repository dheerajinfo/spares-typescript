import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type AccordionContentProps = {
  children: ReactNode;
  className?: string;
};

function AccordionContent({
  children,
  className,
}: AccordionContentProps) {
  return (
    <div
      className={cn(
        "text-base font-normal",
        className
      )}
    >
      {children}
    </div>
  );
}

export default AccordionContent;