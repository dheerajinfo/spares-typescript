import { cn } from "@/utils/cn";

type FolderIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function FolderIcon({
  size,
  className,
  style = "no-outline",
}: FolderIconProps) {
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
      <g clipPath="url(#clip0_914_1066)">
      <path d="M3 4.02634H11.1055C11.3814 4.02645 11.6053 4.25041 11.6055 4.52634V12C11.6055 12.276 11.3815 12.4999 11.1055 12.5H3C2.72386 12.5 2.5 12.2761 2.5 12V4.52634C2.5 4.25019 2.72386 4.02634 3 4.02634Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 3.66667V2.96651C9 2.26188 8.29075 1.77825 7.63479 2.03558L3.38438 3.70305C2.8509 3.91234 2.5 4.42694 2.5 5" stroke="currentColor" strokeLinecap="round"/>
      </g>
      <defs>
      <clipPath id="clip0_914_1066">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  );
}

export default FolderIcon;
