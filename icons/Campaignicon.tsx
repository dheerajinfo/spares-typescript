import { cn } from "@/utils/cn";

type CampaigniconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Campaignicon({
  size,
  className,
  style = "no-outline",
}: CampaigniconProps) {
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
    <path d="M2.55116 4.21348C1.3932 4.4724 0.5 4.625 0.5 4.625V6V7.375C0.5 7.375 1.3932 7.5276 2.55116 7.78652M2.55116 4.21348C3.63029 3.97218 4.93936 3.63854 5.96976 3.25C8.10583 2.44454 11.4395 0.5 11.4395 0.5V1.875C11.4395 2.41197 11.5038 2.71693 11.4395 3.25C11.3733 3.79948 11.0977 4.08803 11.0977 4.625C11.0977 5.16197 11.3733 5.45052 11.4395 6C11.5038 6.53307 11.535 6.84669 11.4395 7.375C11.364 7.79267 11.0977 7.86928 11.0977 8.40625C11.0977 8.94322 11.3805 9.44307 11.4395 10.125C11.4858 10.66 11.4395 11.5 11.4395 11.5C11.4395 11.5 8.10583 9.55546 5.96976 8.75C4.93936 8.36146 3.63029 8.02782 2.55116 7.78652M2.55116 4.21348V7.78652M2.55116 7.78652V10.4688H3.9186M5.96976 6.6875H7.67906" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor"/>
    </svg>
  );
}

export default Campaignicon;
