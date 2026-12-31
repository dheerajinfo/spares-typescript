import { cn } from "@/utils/cn";
import { Tooltip, TooltipButton, TooltipContent } from "@/components/Tooltip";
import type { LinePointDatum } from "./LinePath";

type LinePointsProps = {
  data: LinePointDatum[];
  max: number;
  className?: string;
  fill?: string;
  formatTooltip?: (item: LinePointDatum) => string;
};

function LinePoints({ data, max, className, fill = "#171717", formatTooltip }: LinePointsProps) {
  const safeMax = max > 0 ? max : 1;

  return (
    <div className={cn("absolute inset-0", className)}>
      {data.map((item, index) => {
        const left = data.length === 1 ? 50 : (index / (data.length - 1)) * 100;
        const bottom = (item.value / safeMax) * 100;
        const content = formatTooltip ? formatTooltip(item) : `${item.label}: ${item.value}`;
        const nearRight = index >= data.length - 2;
        const nearTop = bottom > 75;
        const posClass = nearTop
          ? "top-full bottom-auto left-1/2 right-auto -translate-x-1/2 mt-2"
          : nearRight
            ? "top-1/2 bottom-auto left-auto right-full -translate-y-1/2 mr-2"
            : "top-1/2 bottom-auto left-full right-auto -translate-y-1/2 ml-2";
        return (
          <div
            key={item.label}
            className="absolute -translate-x-1/2 translate-y-1/2"
            style={{ left: `${left}%`, bottom: `${bottom}%` }}
          >
            <Tooltip className="h-3 w-3">
              <TooltipButton
                aria-label={content}
                className="h-3 w-3 cursor-default rounded-full bg-transparent px-0 py-0 hover:bg-transparent"
              >
                <span
                  className="block h-2.5 w-2.5 rounded-full border-2 border-white"
                  style={{ backgroundColor: fill }}
                />
              </TooltipButton>
              <TooltipContent pointer={false} className={`${posClass} z-50 rounded bg-neutral-800 px-2 py-1 text-xs text-white`}>
                {content}
              </TooltipContent>
            </Tooltip>
          </div>
        );
      })}
    </div>
  );
}

export default LinePoints;
