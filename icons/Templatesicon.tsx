import { cn } from "@/utils/cn";

type TemplatesiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Templatesicon({
  size,
  className,
  style = "no-outline",
}: TemplatesiconProps) {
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
    <path d="M12 1C12.5523 1 13 1.44772 13 2V12L12.9951 12.1025C12.9438 12.6067 12.5177 13 12 13H2L1.89746 12.9951C1.42703 12.9472 1.05278 12.573 1.00488 12.1025L1 12V2C1 1.44772 1.44772 1 2 1H12ZM2 12H12V4.5H2V12ZM7 8.75C7.27614 8.75 7.5 8.97386 7.5 9.25C7.5 9.52614 7.27614 9.75 7 9.75H3.66699C3.39085 9.75 3.16699 9.52614 3.16699 9.25C3.16699 8.97386 3.39085 8.75 3.66699 8.75H7ZM5 6.5C5.27614 6.5 5.5 6.72386 5.5 7C5.5 7.27614 5.27614 7.5 5 7.5H3.66699C3.39085 7.5 3.16699 7.27614 3.16699 7C3.16699 6.72386 3.39085 6.5 3.66699 6.5H5ZM2 3.5H12V2H2V3.5Z" fill={'currentColor'}/>
    </svg>
  );
}

export default Templatesicon;
