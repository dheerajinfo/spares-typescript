import { cn } from "@/utils/cn";

type SheetButtonProps =
  React.ButtonHTMLAttributes<HTMLButtonElement>;

function SheetButton({
  children,
  className,
  ...props
}: SheetButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center rounded-md h-8 px-3 text-sm font-medium transition hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-neutral-400 cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default SheetButton;