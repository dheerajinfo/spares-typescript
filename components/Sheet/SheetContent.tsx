import { cn } from "@/utils/cn";

type SheetContentProps = {
  children: React.ReactNode;
  className?: string;
};

function SheetContent({
  children,
  className,
}: SheetContentProps) {
  return (
    <div
      className={cn(
        "flex-1 overflow-y-auto px-4 py-4",
        className
      )}
    >
      {children}
    </div>
  );
}

export default SheetContent;