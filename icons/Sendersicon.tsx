import { cn } from "@/utils/cn";

type SendersiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Sendersicon({
  size,
  className,
  style = "no-outline",
}: SendersiconProps) {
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
    <g clipPath="url(#clip0_1886_9222)">
    <g clipPath="url(#clip1_1886_9222)">
    <mask id="stroke0_1886_9222" fill="white">
    <path d="M6.55279 1.89443C6.73705 1.5259 7.26295 1.5259 7.44721 1.89443L12.4602 11.9203C12.6594 12.3188 12.2774 12.7591 11.8548 12.6183L7 11L2.14516 12.6183C1.72257 12.7591 1.34062 12.3188 1.53983 11.9203L6.55279 1.89443Z"/>
    </mask>
    <path d="M6.5 11C6.5 11.2761 6.72386 11.5 7 11.5C7.27614 11.5 7.5 11.2761 7.5 11H7H6.5ZM7.5 8.5C7.5 8.22386 7.27614 8 7 8C6.72386 8 6.5 8.22386 6.5 8.5H7H7.5ZM7 11H7.5L7.5 8.5H7H6.5L6.5 11H7ZM7 11L7.31623 10.0513C7.11096 9.98289 6.88904 9.98289 6.68377 10.0513L7 11ZM1.53983 11.9203L2.43426 12.3675L1.53983 11.9203ZM6.55279 1.89443L5.65836 1.44721L6.55279 1.89443ZM7.44721 1.89443L6.55279 2.34164L11.5657 12.3675L12.4602 11.9203L13.3546 11.4731L8.34164 1.44721L7.44721 1.89443ZM1.53983 11.9203L2.43426 12.3675L7.44721 2.34164L6.55279 1.89443L5.65836 1.44721L0.645407 11.4731L1.53983 11.9203ZM11.8548 12.6183L12.1711 11.6696L7.31623 10.0513L7 11L6.68377 11.9487L11.5386 13.567L11.8548 12.6183ZM7 11L6.68377 10.0513L1.82893 11.6696L2.14516 12.6183L2.46139 13.567L7.31623 11.9487L7 11ZM1.53983 11.9203L0.645407 11.4731C0.0477699 12.6684 1.19361 13.9896 2.46139 13.567L2.14516 12.6183L1.82893 11.6696C2.25153 11.5287 2.63347 11.9691 2.43426 12.3675L1.53983 11.9203ZM12.4602 11.9203L11.5657 12.3675C11.3665 11.9691 11.7485 11.5287 12.1711 11.6696L11.8548 12.6183L11.5386 13.567C12.8064 13.9896 13.9522 12.6684 13.3546 11.4731L12.4602 11.9203ZM7.44721 1.89443L8.34164 1.44721C7.78886 0.341643 6.21115 0.341638 5.65836 1.44721L6.55279 1.89443L7.44721 2.34164C7.26295 2.71017 6.73705 2.71016 6.55279 2.34164L7.44721 1.89443Z" fill={'currentColor'} mask="url(#stroke0_1886_9222)"/>
    </g>
    </g>
    <defs>
    <clipPath id="clip0_1886_9222">
    <rect width="14" height="14" fill="white"/>
    </clipPath>
    <clipPath id="clip1_1886_9222">
    <rect width="14" height="14" fill="white"/>
    </clipPath>
    </defs>
    </svg>
  );
}

export default Sendersicon;
