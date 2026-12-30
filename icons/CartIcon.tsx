import { cn } from "@/utils/cn";

type CartIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function CartIcon({
  size,
  className,
  style = "no-outline",
}: CartIconProps) {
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
      {/* wheels */}
      <circle
        cx="6"
        cy="11.5"
        r="1"
        fill="currentColor"
      />
      <circle
        cx="11"
        cy="11.5"
        r="1"
        fill="currentColor"
      />

      {/* cart outline */}
      <path
        d="M0.5 1H2.6C3.05 1 3.43 1.31 3.52 1.75L3.65 2.25H12.7C13.18 2.25 13.54 2.68 13.45 3.14L12.83 6.45C12.76 6.82 12.44 7.1 12.06 7.1H4.62L4.92 8.5H12"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M3.65 2.25L4.55 6.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />

      <path
        d="M4.92 8.5H12"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default CartIcon;
