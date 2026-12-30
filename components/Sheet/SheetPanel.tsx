import { forwardRef } from "react";
import { cn } from "@/utils/cn";

type SheetPanelProps = {
  children: React.ReactNode;
  className?: string;
};

const SheetPanel = forwardRef<HTMLDivElement, SheetPanelProps>(
  ({ children, className }, ref) => {
    return (
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        className={cn(
          "fixed top-0 left-0 z-50 flex h-screen flex-col bg-white shadow-lg border-l border-neutral-000",
          "transition-transform duration-300 ease-out",
          "overflow-hidden",
          className
        )}
      >
        {children}
      </div>
    );
  }
);

SheetPanel.displayName = "SheetPanel";

export default SheetPanel;