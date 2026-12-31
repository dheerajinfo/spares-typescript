import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const inputVariants = cva(
  [
    "w-full rounded-sm border border-neutral-300 bg-white outline-none transition-colors",
    "placeholder:text-neutral-300",
    "focus:text-neutral-900 focus:border-neutral-900",
    "disabled:cursor-not-allowed disabled:border-neutral-200",
  ],
  {
    variants: {
      size: {
        xs: "h-6 px-2 text-xs",
        sm: "h-10 px-3 text-sm",
        md: "h-12 px-4 text-base",
        lg: "h-14 px-4 text-lg",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  }
);

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> &
  VariantProps<typeof inputVariants> & {
    label?: string;
    labelClassName?: string;
    wrapperClassName?: string;
  };

function Input({
  size,
  label,
  labelClassName,
  wrapperClassName,
  className,
  id,
  ...props
}: InputProps) {
  return (
    <div className={cn("flex flex-col gap-2", wrapperClassName)}>
      {label && id && (
        <label
          htmlFor={id}
          className={cn(
            "text-sm font-medium text-neutral-700",
            labelClassName
          )}
        >
          {label}
        </label>
      )}

      <input
        id={id}
        className={cn(inputVariants({ size }), className)}
        {...props}
      />
    </div>
  );
}

export default Input;