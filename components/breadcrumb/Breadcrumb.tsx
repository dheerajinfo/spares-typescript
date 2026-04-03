import type React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const breadcrumbVariants = cva(
  "flex items-center text-neutral-500",
  {
    variants: {
      size: {
        sm: "gap-1 text-xs",
        md: "gap-2 text-sm",
        lg: "gap-3 text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

type BreadcrumbProps =
  React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof breadcrumbVariants>;

function Breadcrumb({
  className,
  size,
  ...props
}: BreadcrumbProps) {
  return (
    <nav
      aria-label="breadcrumb"
      className={cn(
        breadcrumbVariants({ size }),
        className
      )}
      {...props}
    />
  );
}

export default Breadcrumb;