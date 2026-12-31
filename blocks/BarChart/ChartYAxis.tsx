import { cn } from "@/utils/cn";

type ChartYAxisProps = {
  ticks: number[];
  className?: string;
};

function ChartYAxis({ ticks, className }: ChartYAxisProps) {
  return (
    <div
      className={cn(
        "flex h-56 w-7 shrink-0 flex-col justify-between pr-1 text-right text-xs text-neutral-500",
        className,
      )}
      aria-hidden="true"
    >
      {[...ticks].reverse().map((tick) => (
        <span key={tick}>{tick}</span>
      ))}
    </div>
  );
}

export default ChartYAxis;
