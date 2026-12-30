import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type AccordionButtonProps = {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  iconColor?: string;
  isOpen?: boolean;
  onClick?: () => void;
};

function AccordionButton({
  children,
  className,
  icon,
  iconColor = "currentColor",
  isOpen = false,
  onClick,
}: AccordionButtonProps) {
  const defaultIcon = (
    <svg
      width="6"
      height="9"
      viewBox="0 0 6 9"
      fill="none"
      className={cn(
        "transition-transform duration-300",
        isOpen
          ? "rotate-[270deg]"
          : "rotate-90"
      )}
      aria-hidden="true"
    >
      <path
        d="M1.5 7.5L4.5 4.5L1.5 1.5"
        stroke={iconColor}
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      className={cn(
        "flex w-full items-center justify-between text-base font-normal tracking-wide cursor-pointer",
        className
      )}
    >
      <span>{children}</span>
      {icon ?? defaultIcon}
    </button>
  );
}

export default AccordionButton;