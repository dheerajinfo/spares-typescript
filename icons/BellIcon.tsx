import { cn } from "@/utils/cn";

type BellIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function BellIcon({
  size,
  className,
  style = "no-outline",
}: BellIconProps) {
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
      <path
        d="M5 12C5 12 6 13 7 13C8 13 9 12 9 12"
        stroke="currentColor"
        strokeLinecap="round"
      />

      <path
        d="M6.93848 1.5H7.06152C9.49931 1.5 11.3308 3.65833 11.7568 6.25781C11.9004 7.13355 12.2211 8.16533 12.5449 9.07031C12.8965 10.053 12.2833 11.0888 11.3252 11.1973C9.95089 11.3526 8.29891 11.5 7 11.5C5.70109 11.5 4.0491 11.3526 2.6748 11.1973C1.71671 11.0888 1.10348 10.053 1.45508 9.07031C1.77886 8.16533 2.09956 7.13355 2.24316 6.25781C2.65596 3.73941 4.38759 1.63465 6.71191 1.50586L6.93848 1.5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default BellIcon;
