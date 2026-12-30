import { cn } from "@/utils/cn";

type PathsiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Pathsicon({
  size,
  className,
  style = "no-outline",
}: PathsiconProps) {
  const responsiveSize =
    "w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] md:w-[16px] md:h-[16px] lg:w-[24px] lg:h-[24px] xl:w-[32px] xl:h-[32px]";

  const iconClass = cn("shrink-0", size ? "" : responsiveSize, className);

  const svgProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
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
        <g clipPath="url(#clip0_637_1718)">
        <path d="M12 4V20M20 9V15M4 9V15M8 7V17M16 7V17" stroke="black" strokeLinecap="round"/>
        </g>
        <defs>
        <clipPath id="clip0_637_1718">
        <rect width="24" height="24" fill="white"/>
        </clipPath>
        </defs>
    </svg>
  );
}

export default Pathsicon;
