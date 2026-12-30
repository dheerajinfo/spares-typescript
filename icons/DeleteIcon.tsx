import { cn } from "@/utils/cn";

type DeleteIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function DeleteIcon({
  size,
  className,
  style = "no-outline",
}: DeleteIconProps) {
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
    <path d="M5 6L5.15269 10.9977" strokeLinecap="round" stroke={'currentColor'}/>
    <path d="M7 6V11" strokeLinecap="round" stroke={'currentColor'}/>
    <path d="M9.18359 6L9.0309 10.9977" strokeLinecap="round" stroke={'currentColor'}/>
    <path d="M9 3.4V2C9 1.44771 8.55228 1 8 1H6C5.44772 1 5 1.44772 5 2V3.4M9 3.4H5M9 3.4H11M5 3.4H3M2 3.4H3M3 3.4L3.45063 12.052C3.4783 12.5834 3.9172 13 4.44927 13H9.55073C10.0828 13 10.5217 12.5834 10.5494 12.052L11 3.4M11 3.4H12" strokeLinecap="round" stroke={'currentColor'}/>
    </svg>
  );
}

export default DeleteIcon;
