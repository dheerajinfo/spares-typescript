import { cn } from "@/utils/cn";

type BookmarkIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function BookmarkIcon({
  size,
  className,
  style = "no-outline",
}: BookmarkIconProps) {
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
      <g clipPath="url(#clip0_716_3275)">
      <path d="M3 2C3 1.44772 3.44772 1 4 1H10C10.5523 1 11 1.44772 11 2V13L7.00884 9.00884C7.00396 9.00396 6.99604 9.00396 6.99116 9.00884L3.02134 12.9787C3.01346 12.9865 3 12.981 3 12.9698V2Z" stroke="black" strokeLinejoin="round"/>
      </g>
      <defs>
      <clipPath id="clip0_716_3275">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  );
}

export default BookmarkIcon;
