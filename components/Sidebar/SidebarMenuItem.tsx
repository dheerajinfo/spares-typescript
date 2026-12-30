import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { NavLink } from "react-router-dom";

const sidebarMenuItemVariants = cva(
  [
    "flex items-center rounded-sm transition-all duration-200 select-none",
    "text-neutral-400",
    "hover:bg-neutral-000 hover:text-neutral-500",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300",
    "active:bg-neutral-100 active:text-neutral-500",
  ],
  {
    variants: {
      variant: {
        default: "gap-3 px-3 h-8",
        icon: "justify-center h-8 w-8",
      },
      disabled: {
        true: "pointer-events-none cursor-not-allowed text-neutral-300",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      disabled: false,
    },
  }
);

type SidebarMenuItemProps = VariantProps<
  typeof sidebarMenuItemVariants
> & {
  to?: string;
  icon?: React.ReactNode;
  text?: React.ReactNode;
  className?: string;
};

function SidebarMenuItem({
  to = "/",
  icon,
  text,
  variant,
  disabled,
  className,
}: SidebarMenuItemProps) {
  const placeholderIcon = (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M12.6445 13.3516C12.4489 13.445 12.2312 13.5 12 13.5H2C1.76847 13.5 1.55028 13.4452 1.35449 13.3516L7 7.70703L12.6445 13.3516ZM6.29297 7L0.647461 12.6445C0.554134 12.449 0.5 12.2311 0.5 12V2C0.5 1.76862 0.553895 1.55019 0.647461 1.35449L6.29297 7ZM13.3516 1.35449C13.4452 1.55028 13.5 1.76847 13.5 2V12C13.5 12.2312 13.445 12.4489 13.3516 12.6445L7.70703 7L13.3516 1.35449ZM2 0.5H12C12.2311 0.5 12.449 0.554134 12.6445 0.647461L7 6.29297L1.35449 0.647461C1.55019 0.553895 1.76862 0.5 2 0.5Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="0.75"
      />
    </svg>
  );

  return (
    <NavLink
      to={disabled ? "#" : to}
      tabIndex={disabled ? -1 : 0}
      className={({ isActive }) =>
        cn(
          sidebarMenuItemVariants({
            variant,
            disabled,
          }),
          !disabled &&
            isActive &&
            "bg-neutral-000 text-neutral-900",
          className
        )
      }
    >
      <span className="shrink-0">
        {icon ?? placeholderIcon}
      </span>

      {variant !== "icon" && (
        <span className="text-sm font-normal">
          {text ?? "Menu item"}
        </span>
      )}
    </NavLink>
  );
}

export default SidebarMenuItem;