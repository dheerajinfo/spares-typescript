import { cn } from "@/utils/cn";

type ListiconProps = {
  size?: string;
  className?: string;
  style?: "no-outline" | "outline" | "filled";
};

export function Listicon({
  size,
  className,
  style = "no-outline",
}: ListiconProps) {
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
      <g clipPath="url(#clip0_562_13115)">
      <line x1="5.5" y1="4" x2="11.5" y2="4" stroke="black" strokeLinecap="round"/>
      <path d="M2 4C2 3.72386 2.22386 3.5 2.5 3.5C2.77614 3.5 3 3.72386 3 4C3 4.27614 2.77614 4.5 2.5 4.5C2.22386 4.5 2 4.27614 2 4Z" fill="black"/>
      <line x1="5.5" y1="7" x2="11.5" y2="7" stroke="black" strokeLinecap="round"/>
      <path d="M2 7C2 6.72386 2.22386 6.5 2.5 6.5C2.77614 6.5 3 6.72386 3 7C3 7.27614 2.77614 7.5 2.5 7.5C2.22386 7.5 2 7.27614 2 7Z" fill="black"/>
      <line x1="5.5" y1="10" x2="11.5" y2="10" stroke="black" strokeLinecap="round"/>
      <path d="M2 10C2 9.72386 2.22386 9.5 2.5 9.5C2.77614 9.5 3 9.72386 3 10C3 10.2761 2.77614 10.5 2.5 10.5C2.22386 10.5 2 10.2761 2 10Z" fill="black"/>
      </g>
      <defs>
      <clipPath id="clip0_562_13115">
      <rect width="14" height="14" fill="white"/>
      </clipPath>
      </defs>
    </svg>
  );
}

export default Listicon;
