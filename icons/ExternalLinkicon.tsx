import { cn } from "@/utils/cn";

type ExternalLinkiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function ExternalLinkicon({
  size,
  className,
  style = "no-outline",
}: ExternalLinkiconProps) {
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

  const clipId = "external-link-icon-clip";

  return (
    <svg {...svgProps}>
      <g clipPath={`url(#${clipId})`}>
        <path d="M7 3.5H4C3.72386 3.5 3.5 3.72386 3.5 4V10C3.5 10.2761 3.72386 10.5 4 10.5H10C10.2761 10.5 10.5 10.2761 10.5 10V7H11.5V10C11.5 10.8284 10.8284 11.5 10 11.5H4C3.17157 11.5 2.5 10.8284 2.5 10V4C2.5 3.17157 3.17157 2.5 4 2.5H7V3.5ZM11 2.5C11.2761 2.5 11.5 2.72386 11.5 3V4.86621C11.5 5.14235 11.2761 5.36621 11 5.36621C10.7239 5.36621 10.5 5.14235 10.5 4.86621V4.20703L7.35352 7.35352C7.15825 7.54878 6.84175 7.54878 6.64648 7.35352C6.45122 7.15825 6.45122 6.84175 6.64648 6.64648L9.79297 3.5H9.22266C8.94651 3.5 8.72266 3.27614 8.72266 3C8.72266 2.72386 8.94651 2.5 9.22266 2.5H11Z" fill="currentColor" />
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default ExternalLinkicon;
