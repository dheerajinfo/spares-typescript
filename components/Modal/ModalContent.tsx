import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/utils/cn";

type ModalContentProps = {
  children?: ReactNode;
  className?: string;
  onClose?: () => void;
};

function ModalContent({ children, className, onClose }: ModalContentProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-000/70 backdrop-blur-none"
      onClick={onClose}
    >
      <div
        className={cn(
          "relative z-50 flex h-fit min-w-max flex-col items-start justify-start gap-4 rounded-4 text-sm",
          className,
        )}
        onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export default ModalContent;
