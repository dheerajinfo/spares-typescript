import { cn } from "@/utils/cn";

type InfoiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Infoicon({
  size,
  className,
  style = "no-outline",
}: InfoiconProps) {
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
      <g clipPath="url(#clip0_help_tour)">
        <g clipPath="url(#clip1_help_tour)">
          <path
            d="M6.58052 11V5.54545H7.41859V11H6.58052ZM7.00666 4.63636C6.84331 4.63636 6.70244 4.58073 6.58407 4.46946C6.46807 4.35819 6.41007 4.22443 6.41007 4.06818C6.41007 3.91193 6.46807 3.77817 6.58407 3.6669C6.70244 3.55563 6.84331 3.5 7.00666 3.5C7.17001 3.5 7.30969 3.55563 7.42569 3.6669C7.54406 3.77817 7.60325 3.91193 7.60325 4.06818C7.60325 4.22443 7.54406 4.35819 7.42569 4.46946C7.30969 4.58073 7.17001 4.63636 7.00666 4.63636Z"
            fill="currentColor"
          />
        </g>
        <path
          d="M7 0.5C10.5899 0.5 13.5 3.41015 13.5 7C13.5 10.5899 10.5899 13.5 7 13.5C3.41015 13.5 0.5 10.5899 0.5 7C0.5 3.41015 3.41015 0.5 7 0.5Z"
          stroke="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_help_tour">
          <rect width="14" height="14" fill="white" />
        </clipPath>
        <clipPath id="clip1_help_tour">
          <path
            d="M0 7C0 3.13401 3.13401 0 7 0V0C10.866 0 14 3.13401 14 7V7C14 10.866 10.866 14 7 14V14C3.13401 14 0 10.866 0 7V7Z"
            fill="white"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export default Infoicon;
