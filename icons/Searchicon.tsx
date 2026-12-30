import { cn } from "@/utils/cn";

type SearchiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Searchicon({
  size,
  className,
  style = "no-outline",
}: SearchiconProps) {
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
    <g clipPath="url(#clip0_8_1449)">
    <g clipPath="url(#clip1_8_1449)">
    <circle cx="5" cy="5" r="4" stroke="currentColor"/>
    <path d="M12.4343 13.5657C12.7467 13.8781 13.2533 13.8781 13.5657 13.5657C13.8781 13.2533 13.8781 12.7467 13.5657 12.4343L13 13L12.4343 13.5657ZM8 8L7.43431 8.56569L12.4343 13.5657L13 13L13.5657 12.4343L8.56569 7.43431L8 8Z" fill="currentColor"/>
    </g>
    </g>
    <defs>
    <clipPath id="clip0_8_1449">
    <rect width="14" height="14" fill="white"/>
    </clipPath>
    <clipPath id="clip1_8_1449">
    <rect width="14" height="14" fill="white"/>
    </clipPath>
    </defs>
    </svg>
  );
}

export default Searchicon;
