import { cn } from "@/utils/cn";

type LogouticonProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Logouticon({
  size,
  className,
  style = "no-outline",
}: LogouticonProps) {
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
      <g clipPath="url(#clip0_634_4514)">
      <g clipPath="url(#clip1_634_4514)">
      <path d="M4.75 1C2.55113 1.92365 1 4.1607 1 6.77371C1 10.2124 3.68629 13 7 13C10.3137 13 13 10.2124 13 6.77371C13 4.1607 11.4489 1.92365 9.25 1" stroke="black" strokeLinecap="round"/>
      <path d="M7 4.5V1" stroke="black" strokeLinecap="round"/>
      </g>
      </g>
      <defs>
      <clipPath id="clip0_634_4514">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      <clipPath id="clip1_634_4514">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  );
}

export default Logouticon;
