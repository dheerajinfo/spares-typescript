import { cn } from "@/utils/cn";

type WarningiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Warningicon({
  size,
  className,
  style = "no-outline",
}: WarningiconProps) {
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
      <g clipPath="url(#clip0_warning)">
        <path
          d="M13.2764 12.5528L7.89443 1.78885C7.5259 1.05181 6.4741 1.05181 6.10557 1.78886L0.723607 12.5528C0.391156 13.2177 0.874652 14 1.61803 14H12.382C13.1253 14 13.6088 13.2177 13.2764 12.5528Z"
          strokeLinejoin="round"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M7.375 4.72727L7.30398 9.95455H6.48011L6.40909 4.72727H7.375ZM6.89205 12.0568C6.71686 12.0568 6.56652 11.9941 6.44105 11.8686C6.31558 11.7431 6.25284 11.5928 6.25284 11.4176C6.25284 11.2424 6.31558 11.0921 6.44105 10.9666C6.56652 10.8411 6.71686 10.7784 6.89205 10.7784C7.06723 10.7784 7.21757 10.8411 7.34304 10.9666C7.46851 11.0921 7.53125 11.2424 7.53125 11.4176C7.53125 11.5336 7.50166 11.6402 7.44247 11.7372C7.38565 11.8343 7.30871 11.9124 7.21165 11.9716C7.11695 12.0284 7.01042 12.0568 6.89205 12.0568Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_warning">
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default Warningicon;
