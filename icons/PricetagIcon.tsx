import { cn } from "@/utils/cn";

type PricetagIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function PricetagIcon({
  size,
  className,
  style = "no-outline",
}: PricetagIconProps) {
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
      <g clipPath="url(#clip0_pricetag)">
        <path
          d="M8.08453 0.964722C8.30849 0.904781 8.54598 0.923823 8.75543 1.01843L8.84332 1.06433L11.0953 2.36414C11.3249 2.49674 11.4925 2.71547 11.5611 2.97156L11.9742 4.51355C12.0426 4.76953 12.007 5.04283 11.8746 5.27234L7.43903 12.955L7.38239 13.0409C7.10554 13.4245 6.59411 13.5612 6.16266 13.3671L6.07281 13.3212L11.0084 4.77234L10.5953 3.23035L8.34332 1.93054L6.80133 2.34363L2.36578 10.0262L6.57281 12.455L6.07281 13.3212L1.86578 10.8925L1.77985 10.8368C1.36898 10.5403 1.24087 9.97454 1.49957 9.52625L5.93512 1.84363C6.05111 1.64272 6.23364 1.48931 6.44879 1.40808L6.54254 1.37781L8.08453 0.964722ZM7.51227 4.25476C7.74903 3.84498 8.27426 3.70464 8.68414 3.94128C9.09369 4.17813 9.23323 4.7024 8.99664 5.11218L8.94977 5.18542C8.69576 5.53798 8.21114 5.64744 7.82672 5.42566L7.7525 5.37781C7.40042 5.12369 7.29061 4.63897 7.51227 4.25476ZM8.32672 4.55945C8.25841 4.52008 8.16986 4.54389 8.13043 4.61218L8.11285 4.66589C8.10615 4.72103 8.133 4.77797 8.18414 4.8075C8.23523 4.83666 8.29714 4.83109 8.34137 4.79773L8.37848 4.75476L8.39703 4.70203C8.40171 4.66518 8.39102 4.62721 8.36871 4.59753L8.32672 4.55945Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_pricetag">
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default PricetagIcon;
