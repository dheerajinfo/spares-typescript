import { Link as RouterLink } from "react-router-dom";
import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";

const applinkVariants = cva(
  "flex items-center gap-3 whitespace-nowrap transition-colors duration-300",
  {
    variants: {
      variant: {
        content:
          "font-normal underline text-black hover:text-neutral-700 active:text-neutral-800",
        menu:
          "font-normal text-neutral-700 hover:text-neutral-800 active:text-neutral-900 active:font-medium",
        nav:
          "font-normal text-neutral-700 hover:text-neutral-800 hover:underline active:text-neutral-900 active:underline",
        primarybutton:
          "text-sm font-normal text-white bg-neutral-900 px-5 rounded-sm flex items-center hover:bg-neutral-800 active:bg-neutral-700",
        secondarybutton:
          "text-sm font-normal text-neutral-700 bg-neutral-100 px-5 rounded-sm flex items-center hover:bg-neutral-000 hover:text-neutral-800 active:text-neutral-900",
      },
      size: {
        xs: "",
        sm: "",
        md: "",
        lg: "",
      },
    },
    compoundVariants: [
      { variant: "content", size: "xs", className: "text-xs" },
      { variant: "content", size: "sm", className: "text-sm" },
      { variant: "content", size: "md", className: "text-tiny" },
      { variant: "content", size: "lg", className: "text-base" },

      { variant: "menu", size: "xs", className: "text-xs" },
      { variant: "menu", size: "sm", className: "text-sm" },
      { variant: "menu", size: "md", className: "text-tiny" },
      { variant: "menu", size: "lg", className: "text-base" },

      { variant: "nav", size: "xs", className: "text-xs" },
      { variant: "nav", size: "sm", className: "text-sm" },
      { variant: "nav", size: "md", className: "text-tiny" },
      { variant: "nav", size: "lg", className: "text-base" },

      { variant: "primarybutton", size: "xs", className: "h-6" },
      { variant: "primarybutton", size: "sm", className: "h-8" },
      { variant: "primarybutton", size: "md", className: "h-10" },
      { variant: "primarybutton", size: "lg", className: "h-12" },

      { variant: "secondarybutton", size: "xs", className: "h-6" },
      { variant: "secondarybutton", size: "sm", className: "h-8" },
      { variant: "secondarybutton", size: "md", className: "h-10" },
      { variant: "secondarybutton", size: "lg", className: "h-12" },
    ],
    defaultVariants: {
      variant: "content",
      size: "md",
    },
  }
);

export type AppLinkProps = VariantProps<typeof applinkVariants> & {
  to?: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export function AppLink({
  to,
  children,
  variant,
  size,
  className,
  disabled = false,
}: AppLinkProps) {
  const classes = cn(
    applinkVariants({ variant, size }),
    disabled && "text-neutral-400 cursor-not-allowed pointer-events-none",
    className
  );

  if (disabled || !to) {
    return (
      <span className={classes} aria-disabled={disabled}>
        {children}
      </span>
    );
  }

  return (
    <RouterLink to={to} className={classes}>
      {children}
    </RouterLink>
  );
}

export default AppLink;