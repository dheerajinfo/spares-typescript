import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import Closeicon from "@/icons/Closeicon";

const chipsVariants = cva(
  "inline-flex w-fit flex-row items-center justify-center gap-2 font-normal whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default: "rounded bg-neutral-100 text-neutral-700",

        capsule: "rounded-full bg-neutral-100 text-neutral-700",

        outline:
          "rounded border border-neutral-300 bg-transparent text-neutral-700",

        icon: "rounded bg-neutral-100 text-neutral-700",

        primary: "rounded bg-neutral-900 text-white",
      },

      size: {
        xs: "min-h-6 px-2 text-xs gap-1",
        sm: "min-h-8 px-2.5 text-xs gap-1.5",
        md: "min-h-9 px-3 text-sm gap-2",
        lg: "min-h-11 px-4 text-sm gap-2",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "sm",
    },
  },
);

type ChipsProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof chipsVariants> & {
    children?: ReactNode;
    icon?: ReactNode;
    onRemove?: () => void;
    removeButtonClassName?: string;
  };

function Chips({
  className,
  variant,
  size,
  children,
  icon,
  onRemove,
  removeButtonClassName,
  ...props
}: ChipsProps) {
  return (
    <div className={cn(chipsVariants({ variant, size }), className)} {...props}>
      {icon && (
        <span className="flex shrink-0 items-center justify-center">
          {icon}
        </span>
      )}

      {children}

      {onRemove && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onRemove();
          }}
          aria-label="Remove chip"
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full cursor-pointer opacity-70 hover:opacity-100",
            removeButtonClassName,
          )}
        >
          <Closeicon size="14px" />
        </button>
      )}
    </div>
  );
}

export default Chips;
