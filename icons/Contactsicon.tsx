import { cn } from "@/utils/cn";

type ContactsiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Contactsicon({
  size,
  className,
  style = "no-outline",
}: ContactsiconProps) {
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

  const clipId = "contacts-icon-clip";

  return (
    <svg {...svgProps}>
      <g clipPath={`url(#${clipId})`}>
        <path d="M4.5 8.5H1.5V7.5H4.5V8.5ZM4.5 5.5H1.5V4.5H4.5V5.5Z" fill="currentColor" />
        <path d="M12 1C12.5523 1 13 1.44772 13 2V12C13 12.5177 12.6067 12.9438 12.1025 12.9951L12 13H3.5L3.39746 12.9951C2.92703 12.9472 2.55278 12.573 2.50488 12.1025L2.5 12V2C2.5 1.44772 2.94772 1 3.5 1H12ZM3.5 12H12V2H3.5V12ZM8.14258 6.77148C9.28295 6.77148 10.2129 7.66243 10.2793 8.78613C10.2818 8.82851 10.2861 8.87106 10.2861 8.91406V9.76562L10.2793 9.77148H6.00586L6 9.76562V8.91406C6.00001 8.87305 6.00358 8.83244 6.00586 8.79199C6.06933 7.66561 7.00035 6.77163 8.14258 6.77148ZM8.14258 7.77148C7.55994 7.77162 7.0801 8.20787 7.00977 8.77148H9.27637C9.20604 8.20776 8.72536 7.77148 8.14258 7.77148ZM8.27441 4.00684C8.92269 4.07273 9.42871 4.62047 9.42871 5.28613L9.42188 5.41699C9.35612 6.06516 8.80899 6.57094 8.14355 6.57129L8.01172 6.56445C7.40657 6.503 6.92565 6.02216 6.86426 5.41699L6.85742 5.28613C6.85742 4.57605 7.43347 4 8.14355 4L8.27441 4.00684ZM8.14355 5C7.98576 5 7.85742 5.12834 7.85742 5.28613C7.85765 5.44374 7.9859 5.57129 8.14355 5.57129C8.30089 5.57091 8.42849 5.4435 8.42871 5.28613C8.42871 5.12857 8.30103 5.00038 8.14355 5Z" fill="currentColor" />
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default Contactsicon;
