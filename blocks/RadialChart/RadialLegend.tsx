import { cn } from "@/utils/cn";
import type { RadialDatum } from "./RadialRing";

type RadialLegendProps = { data: RadialDatum[]; className?: string };
const DEFAULT_COLORS = ["#171717", "#525252", "#A3A3A3", "#737373", "#404040"];

function RadialLegend({ data, className }: RadialLegendProps) {
  return (
    <ul className={cn("flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-neutral-700", className)}>
      {data.map((item, index) => (
        <li key={item.label} className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: item.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length] }} aria-hidden="true" />
          <span>{item.label}</span>
          <span className="text-neutral-500">{item.value}/{item.max ?? 100}</span>
        </li>
      ))}
    </ul>
  );
}
export default RadialLegend;
