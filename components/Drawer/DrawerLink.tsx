import { NavLink } from "react-router-dom";
import { cn } from "@/utils/cn";

type MobileDrawerLinkProps = {
  to: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
};

function DrawerLink({
  to,
  icon,
  children,
  disabled = false,
  className,
}: MobileDrawerLinkProps) {
  const baseStyles =
    "text-sm font-normal flex items-center gap-3 p-0 transition-colors";

  if (disabled) {
    return (
      <div
        className={cn(
          baseStyles,
          "text-neutral-400 cursor-not-allowed pointer-events-none",
          className
        )}
      >
        {icon}
        {children}
      </div>
    );
  }

  return (
    <NavLink
      to={to}
      className={cn(
        baseStyles,
        "text-neutral-500 hover:text-neutral-800 active:text-neutral-900",
        className
      )}
    >
      {icon}
      {children}
    </NavLink>
  );
}

export default DrawerLink;