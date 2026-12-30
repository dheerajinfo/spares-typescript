import { cn } from "@/utils/cn";

type ErroriconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Erroricon({
  size,
  className,
  style = "no-outline",
}: ErroriconProps) {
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
      <g clipPath="url(#clip0_error)">
        <g clipPath="url(#clip1_error)">
          <circle cx="7" cy="7" r="6.5" stroke="currentColor" strokeWidth="1" />
          <path d="M2.10006 2.09998L11.9001 11.9" stroke="currentColor" strokeWidth="1" />
        </g>
      </g>
      <defs>
        <clipPath id="clip0_error">
          <rect width="14" height="14" fill="white" />
        </clipPath>
        <clipPath id="clip1_error">
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default Erroricon;
