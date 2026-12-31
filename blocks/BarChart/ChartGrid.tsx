import { cn } from "@/utils/cn";

type ChartGridProps = {
  ticks: number[];
  className?: string;
};

function ChartGrid({ ticks, className }: ChartGridProps) {
  const lines = [...ticks].reverse();

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex flex-col justify-between",
        className,
      )}
      aria-hidden="true"
    >
      {lines.map((tick, index) => (
        <div
          key={tick}
          className={
            index === lines.length - 1
              ? "w-full border-t border-neutral-200"
              : "w-full border-t border-dashed border-neutral-100"
          }
        />
      ))}
    </div>
  );
}

export default ChartGrid;
