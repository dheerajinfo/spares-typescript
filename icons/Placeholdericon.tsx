import { cn } from "@/utils/cn";

type PlaceholdericonProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Placeholdericon({
  size,
  className,
  style = "no-outline",
}: PlaceholdericonProps) {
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
      <g clipPath="url(#clip0_placeholder)">
        <g clipPath="url(#clip1_placeholder)">
          <path
            d="M12 0C13.1046 0 14 0.895431 14 2V12C14 13.1046 13.1046 14 12 14H2C1.93108 14 1.86302 13.9961 1.7959 13.9893C0.787223 13.887 0 13.0357 0 12V2C0 1.93108 0.00393699 1.86302 0.0107422 1.7959C0.113005 0.787223 0.964349 0 2 0H12ZM1.74121 12.9648C1.82386 12.987 1.91038 13 2 13H12C12.0893 13 12.1754 12.9868 12.2578 12.9648L7 7.70703L1.74121 12.9648ZM1.03418 1.74121C1.01211 1.82378 1 1.91047 1 2V12C1 12.0892 1.01227 12.1755 1.03418 12.2578L6.29297 7L1.03418 1.74121ZM7.70703 7L12.9648 12.2578C12.9868 12.1754 13 12.0893 13 12V2C13 1.91038 12.987 1.82386 12.9648 1.74121L7.70703 7ZM2 1C1.91047 1 1.82378 1.01211 1.74121 1.03418L7 6.29297L12.2578 1.03418C12.1755 1.01227 12.0892 1 12 1H2Z"
            fill="currentColor"
          />
        </g>
      </g>
      <defs>
        <clipPath id="clip0_placeholder">
          <rect width="14" height="14" fill="white" />
        </clipPath>
        <clipPath id="clip1_placeholder">
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default Placeholdericon;
