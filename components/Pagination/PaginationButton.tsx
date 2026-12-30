import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import {
  paginationVariants,
  type PaginationVariantProps,
} from "./paginationVariants";

export type PaginationButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  PaginationVariantProps & {
    active?: boolean;
  };

function PaginationButton({
  variant,
  size,
  shape,
  active = false,
  className,
  children,
  ...props
}: PaginationButtonProps) {
  return (
    <button
      type="button"
      data-active={active}
      className={cn(paginationVariants({ variant, size, shape }), className)}
      {...props}
    >
      {children}
    </button>
  );
}

export default PaginationButton;
