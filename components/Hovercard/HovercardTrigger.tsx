import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";

const hovercardTriggerVariants = cva(
  "w-fit flex flex-row items-center justify-center gap-2 font-normal cursor-pointer transition-colors",
  {
    variants: {
      variant: {
        default:
          "rounded-md bg-neutral-100 text-neutral-700 hover:bg-neutral-200 hover:text-neutral-800 active:bg-neutral-300 active:text-neutral-900 disabled:bg-neutral-100 disabled:text-neutral-400",

        outline:
          "rounded-md border border-neutral-900 bg-transparent text-neutral-900 hover:border-neutral-500 hover:text-neutral-500 active:border-neutral-700 active:text-neutral-700 disabled:border-neutral-100 disabled:text-neutral-400",

        capsule:
          "rounded-full bg-neutral-200 text-neutral-900 hover:text-neutral-800 active:text-neutral-700 hover:bg-neutral-100 active:bg-neutral-000 disabled:bg-neutral-100 disabled:text-neutral-400",

        ghost:
          "rounded-md bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-neutral-800 active:bg-neutral-200 active:text-neutral-900 disabled:text-neutral-400",

        icon: "aspect-square rounded-md bg-transparent px-0 text-neutral-900 hover:bg-neutral-100 hover:text-neutral-700 active:bg-neutral-200 active:text-neutral-500 disabled:text-neutral-400",
      },

      size: {
        xs: "h-6 px-2 text-xs",
        sm: "h-9 px-3 text-sm",
        md: "h-12 px-4 text-sm",
        lg: "h-14 px-5 text-base",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "sm",
    },
  },
);

type HovercardTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof hovercardTriggerVariants> & {
    children?: ReactNode;
    className?: string;
  };

function HovercardTrigger({
  children,
  className,
  variant,
  size,
  ...props
}: HovercardTriggerProps) {
  return (
    <button
      type="button"
      className={cn(hovercardTriggerVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
}

export default HovercardTrigger;
