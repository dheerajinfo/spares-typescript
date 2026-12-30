import type { HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const markerVariants = cva("flex w-full items-center gap-3 text-xs", {
  variants: {
    variant: {
      status: "py-1 text-neutral-500",
      note: "rounded-sm bg-neutral-000 px-3 py-2 text-neutral-600",
      bordered:
        "rounded-sm border border-neutral-200 px-3 py-2 text-neutral-700",
      separator: "py-2 text-neutral-400",
    },
  },
  defaultVariants: {
    variant: "status",
  },
});

export type MarkerProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> &
  VariantProps<typeof markerVariants> & {
    icon?: ReactNode;
    label?: ReactNode;
    children?: ReactNode;
  };

function Marker({
  className,
  variant = "status",
  icon,
  label,
  children,
  ...props
}: MarkerProps) {
  const isSeparator = variant === "separator";

  return (
    <div
      role={isSeparator ? "separator" : "note"}
      aria-label={typeof label === "string" ? label : undefined}
      className={cn(markerVariants({ variant }), className)}
      {...props}
    >
      {isSeparator ? (
        <>
          <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
          {icon ? (
            <span className="shrink-0 text-neutral-400">{icon}</span>
          ) : null}
          {label ? (
            <span className="shrink-0 font-medium tracking-wide uppercase">
              {label}
            </span>
          ) : null}
          {children ? (
            <span className="shrink-0 normal-case tracking-normal text-neutral-500">
              {children}
            </span>
          ) : null}
          <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
        </>
      ) : (
        <>
          {icon ? (
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
              {icon}
            </span>
          ) : null}
          <div className="min-w-0 flex-1">
            {label ? (
              <p className="text-xs font-medium leading-5">{label}</p>
            ) : null}
            {children ? (
              <div
                className={cn(
                  "text-xs leading-5",
                  label ? "mt-0.5 text-neutral-500" : "",
                )}
              >
                {children}
              </div>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}

Marker.displayName = "Marker";

export default Marker;
