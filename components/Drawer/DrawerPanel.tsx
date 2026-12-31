import React from "react";
import { cn } from "@/utils/cn";

type DrawerPanelProps = {
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
};

const DrawerPanel = React.forwardRef<HTMLDivElement, DrawerPanelProps>(
  ({ children, className, onClose }, ref) => {
    return (
      <div
        className="fixed inset-0 z-50 flex items-end bg-neutral-000/70 backdrop-blur-none"
        onClick={onClose}
      >
        <div
          ref={ref}
          className={cn(
            "relative flex h-fit w-full flex-col gap-0",
            "border-t border-neutral-000",
            "bg-white p-0 shadow-lg rounded-t-2xl",
            className
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    );
  }
);

DrawerPanel.displayName = "DrawerPanel";

export default DrawerPanel;