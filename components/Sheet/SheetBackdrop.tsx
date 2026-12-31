import { cn } from "@/utils/cn";
import { Backdrop } from "@/components/Backdrop";

type SheetBackdropProps = {
  onClick?: () => void;
  className?: string;
};

function SheetBackdrop({ onClick, className }: SheetBackdropProps) {
  return <Backdrop onClick={onClick} className={cn("z-50", className)} />;
}

export default SheetBackdrop;