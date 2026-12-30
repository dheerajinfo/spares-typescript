import { cn } from "@/utils/cn";

type ActivateiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Activateicon({
  size,
  className,
  style = "no-outline",
}: ActivateiconProps) {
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
    return (
      <svg {...svgProps}>
        <circle cx="7" cy="7" r="6.5" stroke="currentColor" />
        <path
          d="M5 5.26795V8.73205C5 9.50185 5.83333 9.98298 6.5 9.59808L9.5 7.86603C10.1667 7.48113 10.1667 6.51888 9.5 6.13398L6.5 4.40192C5.83333 4.01702 5 4.49815 5 5.26795Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (style === "filled") {
    return (
      <svg {...svgProps}>
        <path
          d="M11.5 6.13397C12.1667 6.51887 12.1667 7.48113 11.5 7.86603L5.5 11.3301C4.83333 11.715 4 11.2339 4 10.4641V3.5359C4 2.7661 4.83333 2.28497 5.5 2.66987L11.5 6.13397Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg {...svgProps}>
      <path
        d="M4 3.5359V10.4641C4 11.2339 4.83333 11.715 5.5 11.3301L11.5 7.86603C12.1667 7.48113 12.1667 6.51887 11.5 6.13397L5.5 2.66987C4.83333 2.28497 4 2.7661 4 3.5359Z"
        strokeWidth="1"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}

export default Activateicon;
