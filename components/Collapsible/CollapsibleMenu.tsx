import { useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";

type CollapsibleMenuProps = {
  children?: ReactNode;
  className?: string;
  icon?: ReactNode;
  label?: ReactNode;
  iconColor?: string;
};

function CollapsibleMenu({
  children,
  className,
  icon,
  label,
  iconColor = "black",
}: CollapsibleMenuProps) {
  const defaultIcon = (
    <svg
      width="9"
      height="6"
      viewBox="0 0 9 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 1L4.5 4.5L8 1"
        stroke={iconColor}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const [openCollapsible, setOpenCollapsible] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpenCollapsible(!openCollapsible)}
        className={cn(
          "flex h-8 items-center justify-between gap-4 rounded text-sm tracking-wide transition hover:bg-opacity-90",
          className
        )}
      >
        <span>{label}</span>
        <span>{icon || defaultIcon}</span>
      </button>

      {openCollapsible && (
        <div className="z-10 flex h-fit min-w-max flex-col items-start justify-start gap-4 rounded-md py-6 text-sm">
          {children}
        </div>
      )}
    </div>
  );
}

export default CollapsibleMenu;