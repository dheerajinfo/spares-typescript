import { useRef, useEffect } from "react";
import { cn } from "@/utils/cn";

export type DropdownProps = {
  children: React.ReactNode;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  className?: string;
};

export function Dropdown({ children, open, setOpen, className }: DropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, [open, setOpen]);

  return (
    <div ref={dropdownRef} className={cn("relative inline-block", className)}>
      {children}
    </div>
  );
}

Dropdown.displayName = "Dropdown";
export default Dropdown;