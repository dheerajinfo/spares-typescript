import { cn } from "@/utils/cn";

type HtmlIconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function HtmlIcon({
  size,
  className,
  style = "no-outline",
}: HtmlIconProps) {
  const responsiveSize =
    "w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] md:w-[16px] md:h-[16px] lg:w-[24px] lg:h-[24px] xl:w-[32px] xl:h-[32px]";

  const iconClass = cn("shrink-0", size ? "" : responsiveSize, className);

  const svgProps = {
    width: size,
    height: size,
    viewBox: "0 0 10 11",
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
      <path d="M5.81996 0.00857447C6.091 0.0595116 6.26976 0.320521 6.21938 0.591582L4.49867 9.76932C4.44772 10.0404 4.18679 10.2192 3.91567 10.1687C3.64425 10.1178 3.46536 9.85616 3.51625 9.58475L5.23695 0.407989C5.28805 0.136957 5.54883 -0.0420868 5.81996 0.00857447ZM1.87758 1.93436C2.03598 1.7083 2.34771 1.653 2.57387 1.81131C2.79978 1.96975 2.8542 2.2815 2.69594 2.5076L1.09047 4.80252C0.970043 4.97467 0.969986 5.20364 1.09047 5.37576L2.69594 7.66971C2.85403 7.89574 2.79959 8.20756 2.57387 8.366C2.34785 8.52421 2.03607 8.46962 1.87758 8.24393L0.271134 5.949C-0.0903664 5.43253 -0.0903898 4.74476 0.271134 4.2283L1.87758 1.93436ZM7.16176 1.81131C7.38774 1.65341 7.69963 1.70782 7.85805 1.93338L9.46449 4.2283C9.8259 4.74464 9.82574 5.43259 9.46449 5.949L7.85805 8.24295C7.69965 8.46901 7.38792 8.52431 7.16176 8.366C6.93574 8.20759 6.88139 7.89585 7.03969 7.66971L8.64516 5.37479C8.7653 5.20268 8.76555 4.97353 8.64516 4.80154L7.03969 2.5076C6.8816 2.28154 6.93598 1.96972 7.16176 1.81131Z" fill="black"/>
    </svg>
  );
}

export default HtmlIcon;
