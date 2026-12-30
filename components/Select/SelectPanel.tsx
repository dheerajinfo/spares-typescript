import React from "react";
import { cn } from "@/utils/cn";
import { useSelect } from "./SelectContext";

export type SelectPanelProps = {
  children: React.ReactNode;
  className?: string;
};

function SelectPanel({ children, className }: SelectPanelProps) {
  const { open, multiple } = useSelect();

  if (!open) return null;

  return (
    <div
      role="listbox"
      aria-multiselectable={multiple}
      className={cn(
        "absolute top-full left-0 mt-2 w-full bg-white border border-neutral-200 shadow-lg flex flex-col gap-1 text-sm z-50 rounded-md p-1",
        className,
      )}
    >
      {children}
    </div>
  );
}

SelectPanel.displayName = "SelectPanel";

export default SelectPanel;
