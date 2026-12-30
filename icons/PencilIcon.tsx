import { cn } from "@/utils/cn";

type PencilIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function PencilIcon({
  size,
  className,
  style = "no-outline",
}: PencilIconProps) {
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
    <g clipPath="url(#clip0_1859_74)">
    <path d="M8.29395 1.49707C8.45965 1.21076 8.82562 1.11233 9.1123 1.27734L11.2021 2.48438C11.489 2.64998 11.5882 3.0168 11.4229 3.30371L6.26367 12.2393L6.18848 12.3418C6.10339 12.4355 5.98948 12.5007 5.86328 12.5264L4.28516 12.8477L4.1748 12.8594C3.95446 12.8629 3.74883 12.7443 3.6416 12.5518L3.59668 12.4502L3.08496 10.9219C3.04435 10.8 3.04446 10.6691 3.08301 10.5488L3.13477 10.4326L8.29395 1.49707ZM4.09082 10.7754L4.43262 11.7959L5.48828 11.582L10.3564 3.15039L8.95898 2.34375L4.09082 10.7754Z" fill={'currentColor'}/>
    </g>
    <defs>
    <clipPath id="clip0_1859_74">
    <rect width="14" height="14" fill={'currentColor'}/>
    </clipPath>
    </defs>
    </svg>
  );
}

export default PencilIcon;
