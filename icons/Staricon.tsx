import { cn } from "@/utils/cn";

type StariconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Staricon({
  size,
  className,
  style = "no-outline",
}: StariconProps) {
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
      <g clipPath="url(#clip0_941_1686)">
      <g clipPath="url(#clip1_941_1686)">
      <path d="M5.03959 5.41092L6.86293 1.30841C6.91572 1.18964 7.08428 1.18964 7.13707 1.30841L8.96041 5.41092C8.98448 5.46509 9.0382 5.5 9.09748 5.5H12.6739C12.802 5.5 12.8712 5.65032 12.7878 5.74762L10.0577 8.9327C10.0221 8.97422 10.0119 9.0318 10.0311 9.08299L11.3743 12.6649C11.4211 12.7895 11.2945 12.9087 11.173 12.8547L7.06092 11.0271C7.02214 11.0098 6.97786 11.0098 6.93908 11.0271L2.82703 12.8547C2.70546 12.9087 2.57895 12.7895 2.62566 12.6649L3.96888 9.08299C3.98808 9.0318 3.9779 8.97422 3.94232 8.9327L1.21224 5.74762C1.12884 5.65032 1.19798 5.5 1.32613 5.5H4.90252C4.9618 5.5 5.01552 5.46509 5.03959 5.41092Z" stroke="black"/>
      </g>
      </g>
      <defs>
      <clipPath id="clip0_941_1686">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      <clipPath id="clip1_941_1686">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  );
}

export default Staricon;
