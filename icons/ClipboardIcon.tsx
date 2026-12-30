import { cn } from "@/utils/cn";

type ClipboardIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function ClipboardIcon({
  size,
  className,
  style = "no-outline",
}: ClipboardIconProps) {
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
      <g clipPath="url(#clip0_clipboard)">
        <path
          d="M10 2H11C11.5523 2 12 2.44772 12 3V12C12 12.5523 11.5523 13 11 13H3C2.44772 13 2 12.5523 2 12V3C2 2.44771 2.44772 2 3 2H4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <mask
          id="path-2-inside-1_clipboard"
          fill="white"
        >
          <rect
            x="4.9"
            width="4.2"
            height="2.1"
            rx="0.5"
          />
        </mask>

        <rect
          x="4.9"
          width="4.2"
          height="2.1"
          rx="0.5"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1"
          mask="url(#path-2-inside-1_clipboard)"
        />
      </g>

      <defs>
        <clipPath id="clip0_clipboard">
          <rect
            width="14"
            height="14"
            fill="white"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export default ClipboardIcon;
