import { cn } from "@/utils/cn";

type CopyIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function CopyIcon({
  size,
  className,
  style = "no-outline",
}: CopyIconProps) {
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
      <g clipPath="url(#clip0_716_3548)">
      <rect x="4.5" y="4.5" width="8" height="8" rx="1" stroke={'currentColor'} strokeLinejoin="round"/>
      <path d="M4.5 9.5H2.5C1.94772 9.5 1.5 9.05228 1.5 8.5V2.5C1.5 1.94772 1.94772 1.5 2.5 1.5H8.5C9.05228 1.5 9.5 1.94772 9.5 2.5V4.5" stroke={'currentColor'} strokeLinejoin="round"/>
      </g>
      <defs>
      <clipPath id="clip0_716_3548">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  );
}

export default CopyIcon;
