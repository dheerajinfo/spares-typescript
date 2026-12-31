import { cn } from "@/utils/cn";
type AreaYAxisProps = { ticks: number[]; className?: string };
function AreaYAxis({ ticks, className }: AreaYAxisProps) {
  return (
    <div className={cn("flex h-56 w-7 shrink-0 flex-col justify-between pr-1 text-right text-xs text-neutral-500", className)} aria-hidden="true">
      {[...ticks].reverse().map((tick) => <span key={tick}>{tick}</span>)}
    </div>
  );
}
export default AreaYAxis;
