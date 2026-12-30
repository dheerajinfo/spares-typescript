import React from "react";
import { cn } from "@/utils/cn";

type DrawerPanelProps = {
  children: React.ReactNode;
  className?: string;
};

const DrawerPanel = React.forwardRef<
  HTMLDivElement,
  DrawerPanelProps
>(({ children, className }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "fixed bottom-0 left-0 h-fit w-full",
        "flex flex-col gap-0",
        "border-t border-neutral-000",
        "bg-white p-0 shadow-lg rounded-t-2xl",
        className
      )}
    >
      {children}
    </div>
  );
});

DrawerPanel.displayName = "DrawerPanel";

export default DrawerPanel;