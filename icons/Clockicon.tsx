import { cn } from "@/utils/cn";

type ClockiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Clockicon({
  size,
  className,
  style = "no-outline",
}: ClockiconProps) {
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
      <circle cx="7" cy="7" r="6.5" stroke="black"/>
      <path d="M7 2.625V7L9.1875 9.1875" stroke="black" strokeLinecap="round"/>
    </svg>
  );
}

export default Clockicon;
