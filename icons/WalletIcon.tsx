import { cn } from "@/utils/cn";

type WalletIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function WalletIcon({
  size,
  className,
  style = "no-outline",
}: WalletIconProps) {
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
      <g clipPath="url(#clip0_wallet)">
        <path
          d="M2 5H12C12.2761 5 12.5 5.22386 12.5 5.5V11.5C12.5 11.7761 12.2761 12 12 12H2C1.72386 12 1.5 11.7761 1.5 11.5V5.5C1.5 5.22386 1.72386 5 2 5Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M12 10H8.5C7.67157 10 7 9.32843 7 8.5C7 7.67157 7.67157 7 8.5 7H12"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M8.44463 8.24514C8.45796 8.18613 8.54204 8.18613 8.55537 8.24514C8.56401 8.28339 8.6079 8.30157 8.64106 8.28063C8.69221 8.24833 8.75167 8.30779 8.71937 8.35894C8.69843 8.3921 8.71661 8.43599 8.75486 8.44463C8.81387 8.45796 8.81387 8.54204 8.75486 8.55537C8.71661 8.56401 8.69843 8.6079 8.71937 8.64106C8.75167 8.69221 8.69221 8.75167 8.64106 8.71937C8.6079 8.69843 8.56401 8.71661 8.55537 8.75486C8.54204 8.81387 8.45796 8.81387 8.44463 8.75486C8.43599 8.71661 8.3921 8.69843 8.35894 8.71937C8.30779 8.75167 8.24833 8.69221 8.28063 8.64106C8.30157 8.6079 8.28339 8.56401 8.24514 8.55537C8.18613 8.54204 8.18613 8.45796 8.24514 8.44463C8.28339 8.43599 8.30157 8.3921 8.28063 8.35894C8.24833 8.30779 8.30779 8.24833 8.35894 8.28063C8.3921 8.30157 8.43599 8.28339 8.44463 8.24514Z"
          fill="currentColor"
        />

        <path
          d="M6.28576 3.6857L3 5H8V4.84629C8 3.96196 7.10684 3.35726 6.28576 3.6857Z"
          fill="currentColor"
          stroke="currentColor"
          strokeLinecap="round"
        />

        <path
          d="M3 4.25H9"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
      </g>

      <defs>
        <clipPath id="clip0_wallet">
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

export default WalletIcon;
