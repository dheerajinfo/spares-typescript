import { cn } from "@/utils/cn";

type MenuIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function MenuIcon({
  size,
  className,
  style = "no-outline",
}: MenuIconProps) {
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
      <g clipPath="url(#clip0_939_1511)">
      <path d="M4.5 4H10M4.5 7H10M4.5 10H10" stroke="black" strokeLinecap="round"/>
      </g>
      <defs>
      <clipPath id="clip0_939_1511">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  );
}

export default MenuIcon;
