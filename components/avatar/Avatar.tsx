import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-000 text-neutral-700 select-none",
  {
    variants: {
      size: {
        sm: "h-6 w-6 text-xs",
        md: "h-9 w-9 text-sm",
        lg: "h-12 w-12 text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

type AvatarProps =
  React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof avatarVariants>;

const Avatar = React.forwardRef<
  HTMLDivElement,
  AvatarProps
>(
  (
    {
      className,
      size,
      ...props
    }: AvatarProps,
    ref: React.ForwardedRef<HTMLDivElement>
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          avatarVariants({ size }),
          className
        )}
        {...props}
      />
    );
  }
);

Avatar.displayName = "Avatar";

export default Avatar;