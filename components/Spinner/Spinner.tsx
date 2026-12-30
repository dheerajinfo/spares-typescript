import type { SVGProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const spinnerVariants = cva("animate-spin shrink-0", {
  variants: {
    size: {
      xs: "h-4 w-4",
      sm: "h-5 w-5",
      md: "h-6 w-6",
      lg: "h-8 w-8",
      xl: "h-10 w-10",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type SpinnerProps = Omit<SVGProps<SVGSVGElement>, "size"> &
  VariantProps<typeof spinnerVariants> & {
    label?: string;
    thickness?: number;
  };

function Spinner({
  className,
  size,
  label = "Loading",
  thickness = 3,
  ...props
}: SpinnerProps) {
  const radius = 10;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg
      role="status"
      aria-label={label}
      viewBox="0 0 24 24"
      fill="none"
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r={radius}
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth={thickness}
      />
      <circle
        cx="12"
        cy="12"
        r={radius}
        stroke="currentColor"
        strokeWidth={thickness}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * 0.25}
      />
    </svg>
  );
}

Spinner.displayName = "Spinner";

export default Spinner;
