import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type TooltipButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
  className?: string;
};

function TooltipButton({
  children,
  className,
  onClick,
  ...props
}: TooltipButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex h-8 items-center justify-center gap-3 rounded px-5 text-sm font-normal tracking-wide transition hover:bg-opacity-90",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default TooltipButton;