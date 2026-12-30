import { cn } from "@/utils/cn";

type SheetFooterProps = {
  children?: React.ReactNode;
  className?: string;
};

function SheetFooter({
  children,
  className,
}: SheetFooterProps) {
  return (
    <div
      className={cn(
        "border-t border-neutral-200 px-4 py-4",
        className
      )}
    >
      {children}
    </div>
  );
}

export default SheetFooter;