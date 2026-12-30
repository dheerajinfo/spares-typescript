import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import DownCaretIcon from "@/icons/DownCaretIcon";

const datepickerButtonVariants = cva(
  "flex flex-row items-center justify-between gap-3 cursor-pointer focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0",
  {
    variants: {
      variant: {
        primary:
          "bg-neutral-900 text-white hover:bg-neutral-800 active:bg-neutral-700 disabled:bg-neutral-100 disabled:text-neutral-400",
        secondary:
          "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-neutral-800 active:bg-neutral-300 active:text-neutral-900 disabled:bg-neutral-100 disabled:text-neutral-400",
        capsule:
          "rounded-full bg-neutral-900 text-white hover:bg-neutral-800 active:bg-neutral-700 disabled:bg-neutral-100 disabled:text-neutral-400",
        outline:
          "border border-neutral-900 bg-transparent text-neutral-900 hover:border-neutral-500 hover:text-neutral-500 active:border-neutral-700 active:text-neutral-700 disabled:border-neutral-100 disabled:text-neutral-400",
        ghost:
          "bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-neutral-800 active:bg-neutral-200 active:text-neutral-900 disabled:text-neutral-400",
        icon: "aspect-square bg-transparent px-0 text-neutral-900 hover:text-neutral-700 active:text-neutral-500 disabled:text-neutral-400",
        iconfilled:
          "aspect-square rounded-sm bg-neutral-900 px-0 text-white hover:bg-neutral-800 active:bg-neutral-700 disabled:bg-neutral-200",
      },
      size: {
        xs: "h-6 px-3 text-xs",
        sm: "h-9 px-4 text-sm",
        md: "h-12 px-5 text-sm",
        lg: "h-14 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "sm",
    },
  },
);

type DatepickerButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof datepickerButtonVariants> & {
    className?: string;
    children?: ReactNode;
    icon?: ReactNode;
    showIcon?: boolean;
  };

function DatepickerButton({
  className,
  variant,
  size,
  children,
  icon,
  showIcon = true,
  type = "button",
  ...props
}: DatepickerButtonProps) {
  return (
    <button
      type={type}
      className={cn(datepickerButtonVariants({ variant, size }), className)}
      {...props}
    >
      {children}

      {showIcon && (icon ?? <DownCaretIcon size="16px" />)}
    </button>
  );
}

export default DatepickerButton;
