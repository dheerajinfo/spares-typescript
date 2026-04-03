import { cn } from "@/utils/cn";

type BackdropProps = {
  className?: string;
};

function Backdrop({ className }: BackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-40 bg-black/70 backdrop-blur-sm",
        className
      )}
    />
  );
}

export default Backdrop;