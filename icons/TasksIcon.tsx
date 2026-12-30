import { cn } from "@/utils/cn";

type TasksIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function TasksIcon({
  size,
  className,
  style = "no-outline",
}: TasksIconProps) {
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

  const clipId = "tasks-icon-clip";
  const maskId = "tasks-icon-mask";

  return (
    <svg {...svgProps}>
      <g clipPath={`url(#${clipId})`}>
        <path d="M10 2H11C11.5523 2 12 2.44772 12 3V12C12 12.5523 11.5523 13 11 13H3C2.44772 13 2 12.5523 2 12V3C2 2.44771 2.44772 2 3 2H4" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
        <rect x="4.90002" width="4.2" height="2.1" rx="0.5" fill="currentColor" />
        <mask id={maskId} fill="white">
          <path d="M4.90002 0.5C4.90002 0.223858 5.12388 0 5.40002 0H8.60002C8.87617 0 9.10002 0.223858 9.10002 0.5V1.6C9.10002 1.87614 8.87617 2.1 8.60002 2.1H5.40002C5.12388 2.1 4.90002 1.87614 4.90002 1.6V0.5Z" />
        </mask>
        <rect x="4.90002" width="4.2" height="2.1" rx="0.5" strokeWidth="1" stroke="currentColor" mask={`url(#${maskId})`} />
        <path d="M4 7H6" strokeLinecap="round" stroke="currentColor" />
        <path d="M4 9.5H8.5" strokeLinecap="round" stroke="currentColor" />
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default TasksIcon;
