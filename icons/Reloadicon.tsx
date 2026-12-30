import { cn } from "@/utils/cn";

type ReloadiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Reloadicon({
  size,
  className,
  style = "no-outline",
}: ReloadiconProps) {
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
    <g clipPath="url(#clip0_1108_12025)">
    <g clipPath="url(#clip1_1108_12025)">
    <path d="M3.35358 8.64648C3.54881 8.84174 3.54881 9.15826 3.35358 9.35352C3.18432 9.52278 2.92407 9.54508 2.73053 9.4209C3.32554 11.2096 5.01147 12.5 7.00006 12.5C9.48533 12.5 11.5001 10.4853 11.5001 8C11.5001 7.72386 11.7239 7.5 12.0001 7.5C12.2762 7.50002 12.5001 7.72387 12.5001 8C12.5001 11.0376 10.0376 13.5 7.00006 13.5C4.33804 13.5 2.11775 11.6088 1.60944 9.09668L1.35358 9.35352C1.15832 9.54877 0.841809 9.54876 0.646545 9.35352C0.451283 9.15825 0.451283 8.84175 0.646545 8.64648L2.00006 7.29297L3.35358 8.64648ZM7.00006 0.5C9.66207 0.500018 11.8824 2.39122 12.3907 4.90332L12.6465 4.64648C12.8418 4.45124 13.1583 4.45123 13.3536 4.64648C13.5488 4.84174 13.5488 5.15826 13.3536 5.35352L12.0001 6.70703L10.6465 5.35352C10.4513 5.15825 10.4513 4.84175 10.6465 4.64648C10.8158 4.47723 11.0761 4.4549 11.2696 4.5791C10.6746 2.79037 8.98864 1.50002 7.00006 1.5C4.51478 1.5 2.50006 3.51472 2.50006 6C2.50006 6.27613 2.27619 6.49998 2.00006 6.5C1.72392 6.5 1.50006 6.27614 1.50006 6C1.50006 2.96243 3.96249 0.5 7.00006 0.5Z" fill="black"/>
    </g>
    </g>
    <defs>
    <clipPath id="clip0_1108_12025">
    <rect width="14" height="14" fill="white"/>
    </clipPath>
    <clipPath id="clip1_1108_12025">
    <rect width="14" height="14" fill="white"/>
    </clipPath>
    </defs>
    </svg>
  );
}

export default Reloadicon;
