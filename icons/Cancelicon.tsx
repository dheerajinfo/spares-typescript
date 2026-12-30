import { cn } from "@/utils/cn";

type CanceliconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Cancelicon({
  size,
  className,
  style = "no-outline",
}: CanceliconProps) {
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
    <g clipPath="url(#clip0_1108_11217)">
    <mask id="stroke0_1108_11217" fill="white">
    <path d="M14 7C14 10.866 10.866 14 7 14C3.13401 14 0 10.866 0 7C0 3.13401 3.13401 0 7 0C10.866 0 14 3.13401 14 7Z"/>
    </mask>
    <path d="M14 7C14 10.866 10.866 14 7 14C3.13401 14 0 10.866 0 7C0 3.13401 3.13401 0 7 0C10.866 0 14 3.13401 14 7Z" strokeWidth="1" stroke={'currentColor'} mask="url(#stroke0_1108_11217)"/>
    <path d="M5 5L7 7M7 7L9 9M7 7L5 9M7 7L9 5" strokeLinecap="round" strokeLinejoin="round" stroke={'currentColor'}/>
    </g>
    <defs>
    <clipPath id="clip0_1108_11217">
    <rect width="14" height="14" fill="white"/>
    </clipPath>
    </defs>
    </svg>
  );
}

export default Cancelicon;
