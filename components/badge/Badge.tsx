import { type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md font-normal",
  {
    variants: {
      variant: {
        default: "bg-neutral-700 text-white",
        text: "bg-transparent text-neutral-900 px-0",
        capsule: "rounded-full bg-neutral-700 text-white",
        outline: "border border-neutral-900",
        icon: "bg-neutral-900 text-white px-0",
        indicator: "rounded-full bg-neutral-900 p-0",
      },
      size: {
        sm: "h-5 px-2 text-xs",
        md: "h-6 px-3 text-sm",
        lg: "h-8 px-4 text-base",
      },
    },
    compoundVariants: [
      {
        variant: "indicator",
        size: "sm",
        className: "h-1 w-1 px-0",
      },
      {
        variant: "indicator",
        size: "md",
        className: "h-2 w-2 px-0",
      },
      {
        variant: "indicator",
        size: "lg",
        className: "h-3 w-3 px-0",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "sm",
    },
  }
);

type BadgeProps = {
  children?: ReactNode;
  className?: string;
} & VariantProps<typeof badgeVariants>;

function Badge({
  children,
  className,
  variant,
  size,
}: BadgeProps) {
  return (
    <span
      className={cn(
        badgeVariants({ variant, size }),
        className
      )}
    >
      {children}
    </span>
  );
}

export default Badge;