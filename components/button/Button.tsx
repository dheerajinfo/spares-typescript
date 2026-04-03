import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "flex flex-row items-center justify-center gap-3 rounded-sm px-5 text-sm font-normal cursor-pointer",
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
        icon:
          "aspect-square bg-transparent px-0 text-neutral-900 hover:text-neutral-700 active:text-neutral-500 disabled:text-neutral-400",
        iconfilled:
          "aspect-square rounded-sm bg-neutral-900 px-0 text-white hover:bg-neutral-800 active:bg-neutral-700 disabled:bg-neutral-200",
      },
      size: {
        xs: "h-6",
        sm: "h-9",
        md: "h-12",
        lg: "h-14",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "sm",
    },
  }
);

type ButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
    children?: ReactNode;
  };

function Button({
  className,
  variant,
  size,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        buttonVariants({ variant, size }),
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;