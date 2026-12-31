import { cn } from "@/utils/cn";

type LineXAxisProps = {
  labels: string[];
  className?: string;
  gutterClassName?: string;
};

function LineXAxis({ labels, className, gutterClassName = "w-7 shrink-0" }: LineXAxisProps) {
  return (
    <div className={cn("mt-2 flex gap-3", className)}>
      <div className={gutterClassName} aria-hidden="true" />
      <div className="grid flex-1" style={{ gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))` }}>
        {labels.map((label) => (
          <span key={label} className="text-center text-xs text-neutral-600">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default LineXAxis;
