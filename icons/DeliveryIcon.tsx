import { cn } from "@/utils/cn";

type DeliveryIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function DeliveryIcon({
  size,
  className,
  style = "no-outline",
}: DeliveryIconProps) {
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
      <g clipPath="url(#clip0_delivery)">
        <g clipPath="url(#clip1_delivery)">
          <path
            d="M1 1H6.25C7.35457 1 8.25 1.89543 8.25 3V6M4.81818 11H6.72727M1.5 11C1.22386 11 1 10.7761 1 10.5V6M2.27273 2.42857H3.54545M1 4.21429H3.54545"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M8.25 9.81251V8.12501V6C8.25 5.44772 8.69772 5 9.25 5L10.875 5.00001M10 11H10.875L13.0474 10.7931C13.304 10.7687 13.5 10.5531 13.5 10.2954V8.12501M10.875 5.00001H12.5C13.0523 5.00001 13.5 5.44773 13.5 6.00001V8.12501M10.875 5.00001V8.12501H13.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="3.5"
            cy="11.5"
            r="1.5"
            stroke="currentColor"
          />

          <circle
            cx="8.25"
            cy="11.5"
            r="1.5"
            stroke="currentColor"
          />
        </g>
      </g>

      <defs>
        <clipPath id="clip0_delivery">
          <rect
            width="14"
            height="14"
            fill="white"
          />
        </clipPath>

        <clipPath id="clip1_delivery">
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

export default DeliveryIcon;
