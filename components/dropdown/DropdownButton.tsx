import { cn } from "@/utils/cn";

export type DropdownButtonProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  ariaExpanded?: boolean;
};

export function DropdownButton({
  children,
  className,
  onClick,
  ariaExpanded,
}: DropdownButtonProps) {
  return (
    <button
      type="button"
      aria-haspopup="menu"
      aria-expanded={ariaExpanded}
      onClick={onClick}
      className={cn(
        "flex items-center justify-center gap-3 h-8 text-sm font-medium tracking-wide rounded cursor-pointer transition hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400",
        className
      )}
    >
      {children}
    </button>
  );
}

DropdownButton.displayName = "DropdownButton";
export default DropdownButton;