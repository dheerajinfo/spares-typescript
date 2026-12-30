import { cn } from "@/utils/cn";

type LeftCaretIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function LeftCaretIcon({
  size,
  className,
  style = "no-outline",
}: LeftCaretIconProps) {
  const responsiveSize =
    "w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] md:w-[16px] md:h-[16px] lg:w-[24px] lg:h-[24px] xl:w-[32px] xl:h-[32px]";

  const iconClass = cn("shrink-0", size ? "" : responsiveSize, className);

  const svgProps = {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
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
      <path d="M10.25 11.25L6.75 7.75L10.25 4.25" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
    </svg>
  );
}

export default LeftCaretIcon;
