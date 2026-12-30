import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type ModalContentProps = {
  children?: ReactNode;
  className?: string;
};

function ModalContent({ children, className }: ModalContentProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className={cn(
          "relative z-50 flex h-fit min-w-max flex-col items-start justify-start gap-4 rounded-4 text-sm",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default ModalContent;