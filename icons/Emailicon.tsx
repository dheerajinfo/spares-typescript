import { cn } from "@/utils/cn";

type EmailiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Emailicon({
  size,
  className,
  style = "no-outline",
}: EmailiconProps) {
  const responsiveSize =
    "w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] md:w-[16px] md:h-[16px] lg:w-[24px] lg:h-[24px] xl:w-[32px] xl:h-[32px]";

  const iconClass = cn("shrink-0", size ? "" : responsiveSize, className);

  const svgProps = {
    width: size,
    height: size,
    viewBox: "0 0 12 12",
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
    <mask id="stroke0_1394_8574" fill="white">
    <path d="M0 2C0 0.895431 0.895431 0 2 0H10C11.1046 0 12 0.895431 12 2V10C12 11.1046 11.1046 12 10 12H2C0.895431 12 0 11.1046 0 10V2Z"/>
    </mask>
    <path d="M10.1036 2.60355C10.2988 2.40829 10.2988 2.09171 10.1036 1.89645C9.90829 1.70118 9.59171 1.70118 9.39645 1.89645L9.75 2.25L10.1036 2.60355ZM2.60355 1.89645C2.40829 1.70118 2.09171 1.70118 1.89645 1.89645C1.70118 2.09171 1.70118 2.40829 1.89645 2.60355L2.25 2.25L2.60355 1.89645ZM6.70711 5.29289L7.06066 5.64645L10.1036 2.60355L9.75 2.25L9.39645 1.89645L6.35355 4.93934L6.70711 5.29289ZM5.29289 5.29289L5.64645 4.93934L2.60355 1.89645L2.25 2.25L1.89645 2.60355L4.93934 5.64645L5.29289 5.29289ZM6.70711 5.29289L6.35355 4.93934C6.15829 5.1346 5.84171 5.1346 5.64645 4.93934L5.29289 5.29289L4.93934 5.64645C5.52513 6.23223 6.47487 6.23223 7.06066 5.64645L6.70711 5.29289ZM2 0V1H10V0V-1H2V0ZM12 2H11V10H12H13V2H12ZM10 12V11H2V12V13H10V12ZM0 10H1V2H0H-1V10H0ZM2 12V11C1.44772 11 1 10.5523 1 10H0H-1C-1 11.6569 0.343146 13 2 13V12ZM12 10H11C11 10.5523 10.5523 11 10 11V12V13C11.6569 13 13 11.6569 13 10H12ZM10 0V1C10.5523 1 11 1.44772 11 2H12H13C13 0.343146 11.6569 -1 10 -1V0ZM2 0V-1C0.343146 -1 -1 0.343146 -1 2H0H1C1 1.44772 1.44772 1 2 1V0Z" fill="currentColor" mask="url(#stroke0_1394_8574)"/>
    </svg>
  );
}

export default Emailicon;
