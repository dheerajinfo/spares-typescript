import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type AccordionItemProps = {
  children: ReactNode;
  className?: string;
};

function AccordionItem({
  children,
  className,
}: AccordionItemProps) {
  return (
    <div className={cn(className)}>
      {children}
    </div>
  );
}

export default AccordionItem;