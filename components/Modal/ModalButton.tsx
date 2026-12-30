import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type ModalButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
  className?: string;
};

function ModalButton({
  onClick,
  children,
  className,
  ...props
}: ModalButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex h-8 cursor-pointer items-center justify-center gap-3 rounded px-5 text-sm font-normal tracking-wide transition hover:bg-opacity-90",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default ModalButton;