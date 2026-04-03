import * as React from "react";
import { cn } from "@/utils/cn";

type AvatarFallbackProps =
  React.HTMLAttributes<HTMLSpanElement> & {
    initials?: string;
  };

const DefaultFallbackIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7 0.5C8.38071 0.5 9.5 1.61929 9.5 3C9.5 4.38071 8.38071 5.5 7 5.5C5.61929 5.5 4.5 4.38071 4.5 3C4.5 1.61929 5.61929 0.5 7 0.5Z"
      fill="currentColor"
    />
    <path
      d="M7 7.5C9.48528 7.5 11.5 9.51472 11.5 12V13.5H2.5V12C2.5 9.51472 4.51472 7.5 7 7.5Z"
      fill="currentColor"
    />
  </svg>
);

const AvatarFallback = React.forwardRef<
  HTMLSpanElement,
  AvatarFallbackProps
>(
  (
    {
      initials,
      className,
      children,
      ...props
    }: AvatarFallbackProps,
    ref: React.ForwardedRef<HTMLSpanElement>
  ) => {
    return (
      <span
        ref={ref}
        className={cn(
          "flex h-full w-full items-center justify-center",
          className
        )}
        {...props}
      >
        {children ?? initials ?? (
          <DefaultFallbackIcon />
        )}
      </span>
    );
  }
);

AvatarFallback.displayName = "AvatarFallback";

export default AvatarFallback;