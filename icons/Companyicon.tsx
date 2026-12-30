import { cn } from "@/utils/cn";

type CompanyiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Companyicon({
  size,
  className,
  style = "no-outline",
}: CompanyiconProps) {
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

  const maskId = "company-icon-mask";

  return (
    <svg {...svgProps}>
      <mask id={maskId} fill="white">
        <path d="M3 2C3 1.44772 3.44772 1 4 1H10C10.5523 1 11 1.44772 11 2V7V10C11 10 11 10.6095 11 11C11 11.3905 11 12 11 12H12V13H2V12H3V9.25V6.5V2Z" />
      </mask>
      <path d="M5 4V4.5H6V4V3.5H5V4ZM8 4V4.5H9V4V3.5H8V4ZM5 6.5V7H6V6.5V6H5V6.5ZM8 6.5V7H9V6.5V6H8V6.5ZM5 9V9.5H6V9V8.5H5V9ZM8 9V9.5H9V9V8.5H8V9ZM12 13V14H13V13H12ZM2 13H1V14H2V13ZM2 12V11H1V12H2ZM3 12V13H4V12H3ZM12 12H13V11H12V12ZM11 12H10V13H11V12ZM4 1V2H10V1V0H4V1ZM12 13V12H2V13V14H12V13ZM2 13H3V12H2H1V13H2ZM3 6.5H4V2H3H2V6.5H3ZM3 9.25H4V6.5H3H2V9.25H3ZM2 12V13H3V12V11H2V12ZM3 12H4V9.25H3H2V12H3ZM11 2H10V7H11H12V2H11ZM11 7H10V10H11H12V7H11ZM12 12H11V13H12H13V12H12ZM11 12V13H12V12V11H11V12ZM11 10H10V11H11H12V10H11ZM11 11H10V12H11H12V11H11ZM10 1V2V2H11H12C12 0.895431 11.1046 0 10 0V1ZM4 1V0C2.89543 0 2 0.895431 2 2H3H4V2V1Z" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}

export default Companyicon;
