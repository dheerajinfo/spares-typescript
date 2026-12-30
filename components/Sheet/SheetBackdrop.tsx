import { cn } from "@/utils/cn";

type SheetBackdropProps = {
  onClick?: () => void;
  className?: string;
};

function SheetBackdrop({
  onClick,
  className,
}: SheetBackdropProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "fixed inset-0 z-50 bg-neutral-000/70 backdrop-blur-sm",
        className
      )}
    />
  );
}

export default SheetBackdrop;