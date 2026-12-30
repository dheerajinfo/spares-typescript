import { cn } from "@/utils/cn";

type WishlistIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function WishlistIcon({
  size,
  className,
  style = "no-outline",
}: WishlistIconProps) {
  const responsiveSize =
    "w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] md:w-[16px] md:h-[16px] lg:w-[24px] lg:h-[24px] xl:w-[32px] xl:h-[32px]";

  const iconClass = cn("shrink-0", size ? "" : responsiveSize, className);

  const svgProps = {
    width: size,
    height: size,
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: iconClass,
  };

  if (style === "outline") {
    return <></>;
  }

  if (style === "filled") {
    return <></>;
  }

  return (
    <svg {...svgProps}>
      <g clipPath="url(#wishlistClip0)">
        <g clipPath="url(#wishlistClip1)">
          <path
            d="M4 1C6 1 7 2.14286 7 2.14286C7 2.14286 8.06454 1 10 1C11.9355 1 13 2.53502 13 4.42857C13 9 7 13 7 13C7 13 1.00001 9 1 4.42857C0.999995 2.71429 2 1 4 1Z"
            stroke="currentColor"
          />
        </g>
      </g>
      <defs>
        <clipPath id="wishlistClip0">
          <rect width="14" height="14" fill="white" />
        </clipPath>
        <clipPath id="wishlistClip1">
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default WishlistIcon;
