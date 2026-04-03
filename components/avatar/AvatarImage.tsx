import * as React from "react";
import { cn } from "@/utils/cn";

type AvatarImageProps =
  React.ImgHTMLAttributes<HTMLImageElement>;

const AvatarImage = React.forwardRef<
  HTMLImageElement,
  AvatarImageProps
>(
  (
    {
      className,
      alt = "Avatar",
      ...props
    }: AvatarImageProps,
    ref: React.ForwardedRef<HTMLImageElement>
  ) => {
    const [hasError, setHasError] =
      React.useState(false);

    if (hasError) return null;

    return (
      <img
        ref={ref}
        alt={alt}
        className={cn(
          "h-full w-full object-cover",
          className
        )}
        onError={() => setHasError(true)}
        {...props}
      />
    );
  }
);

AvatarImage.displayName = "AvatarImage";

export default AvatarImage;