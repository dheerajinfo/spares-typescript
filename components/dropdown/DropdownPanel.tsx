import { cn } from "@/utils/cn";

export type DropdownPanelProps = {
  children: React.ReactNode;
  className?: string;
};

export function DropdownPanel({ children, className }: DropdownPanelProps) {
  return (
    <div
      role="menu"
      className={cn(
        "absolute mt-2 min-w-[8rem] bg-white shadow-lg flex flex-col gap-2 text-sm z-50 rounded-md p-2",
        className
      )}
    >
      {children}
    </div>
  );
}

DropdownPanel.displayName = "DropdownPanel";
export default DropdownPanel;