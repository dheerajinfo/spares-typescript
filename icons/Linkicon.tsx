import { cn } from "@/utils/cn";

type LinkiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Linkicon({
  size,
  className,
  style = "no-outline",
}: LinkiconProps) {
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
    <g clipPath="url(#clip0_1108_11445)">
    <path d="M4.40203 8.49999L9.59818 5.49999M7.20107 10.3481L5.90203 11.0981C4.46715 11.9265 2.63238 11.4349 1.80396 9.99999C0.975528 8.56511 1.46715 6.73034 2.90203 5.90192L4.20107 5.15192M9.79915 8.84807L11.0982 8.09807C12.5331 7.26964 13.0247 5.43487 12.1963 3.99999C11.3678 2.56511 9.53306 2.07349 8.09818 2.90192L6.79915 3.65192" strokeLinecap="round" stroke={'currentColor'}/>
    </g>
    <defs>
    <clipPath id="clip0_1108_11445">
    <rect width="14" height="14" fill="white"/>
    </clipPath>
    </defs>
    </svg>
  );
}

export default Linkicon;
