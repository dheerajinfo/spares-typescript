import { cn } from "@/utils/cn";

type EditiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Editicon({
  size,
  className,
  style = "no-outline",
}: EditiconProps) {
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
      <g clipPath="url(#clip0_edit)">
        <g clipPath="url(#clip1_edit)">
          <path
            d="M5.875 3.25H3C1.89543 3.25 1 4.14543 1 5.25V11C1 12.1046 1.89543 13 3 13H8.75C9.85457 13 10.75 12.1046 10.75 11V8.125"
            strokeLinecap="round"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M11.5352 4.24231L7.77734 8.00012H6V6.2218L9.55566 2.66711L9.75684 2.46399L11.5352 4.24231ZM11.5146 0.707153C11.9052 0.316629 12.5392 0.316629 12.9297 0.707153L13.293 1.07043C13.6834 1.46087 13.6832 2.09395 13.293 2.4845L12.2422 3.53528L10.4639 1.75696L11.5146 0.707153Z"
            fill="currentColor"
          />
        </g>
      </g>
      <defs>
        <clipPath id="clip0_edit">
          <rect width="14" height="14" fill="white" />
        </clipPath>
        <clipPath id="clip1_edit">
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default Editicon;
