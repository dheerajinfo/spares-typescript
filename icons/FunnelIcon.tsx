import { cn } from "@/utils/cn";

type FunnelIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function FunnelIcon({
  size,
  className,
  style = "no-outline",
}: FunnelIconProps) {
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

  const clipId = "crm-icon-clip";
  const mask0Id = "crm-icon-mask0";
  const mask1Id = "crm-icon-mask1";

  return (
    <svg {...svgProps}>
      <g clipPath={`url(#${clipId})`}>
        <mask id={mask0Id} fill="white">
          <path d="M13 3C13 4.10457 10.3137 5 7 5C3.68629 5 1 4.10457 1 3C1 1.89543 3.68629 1 7 1C10.3137 1 13 1.89543 13 3Z" />
        </mask>
        <ellipse cx="7" cy="3" rx="6" ry="2" strokeWidth="1" stroke="currentColor" mask={`url(#${mask0Id})`} />
        <mask id={mask1Id} fill="white">
          <path d="M1.23739 3.52753C1.14749 3.32776 1.33939 3.11274 1.54846 3.17816C2.65183 3.52342 5.18893 4.25 7 4.25C8.828 4.25 11.3957 3.50977 12.4821 3.16858C12.6863 3.10444 12.8766 3.30859 12.7971 3.50733L9.12572 12.6857C9.04979 12.8755 8.86594 13 8.66148 13H5.82329C5.62654 13 5.44807 12.8846 5.36733 12.7052L1.23739 3.52753Z" />
        </mask>
        <path d="M7 4.25C5.18893 4.25 2.65183 3.52342 1.54846 3.17816C1.33939 3.11274 1.14749 3.32776 1.23739 3.52753L5.36733 12.7052C5.44807 12.8846 5.62654 13 5.82329 13H8.66148C8.86594 13 9.04979 12.8755 9.12572 12.6857L12.7971 3.50733C12.8766 3.30859 12.6863 3.10444 12.4821 3.16858C11.3957 3.50977 8.828 4.25 7 4.25Z" strokeWidth="1" strokeLinejoin="round" stroke="currentColor" mask={`url(#${mask1Id})`} />
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default FunnelIcon;
