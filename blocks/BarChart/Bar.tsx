import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { ChartTooltip } from "@/blocks/ChartTooltip";

type BarProps = {
  label: string;
  value: number;
  max: number;
  tooltip?: ReactNode;
  tooltipLabel?: string;
  tooltipPosition?: "left" | "right";
  className?: string;
  barClassName?: string;
};

function Bar({
  label,
  value,
  max,
  tooltip,
  tooltipLabel,
  className,
  barClassName,
}: BarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const safeMax = max > 0 ? max : 1;
  const height = value > 0 ? (value / safeMax) * 100 : 0;
  const content = tooltip ?? tooltipLabel ?? `${value} on ${label}`;

  const handleMove = (event: MouseEvent<HTMLSpanElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex h-full min-w-10 flex-1 items-end justify-center",
        className,
      )}
      style={{ zIndex: hovered ? 50 : 10 }}
    >
      <div
        className="relative flex w-full items-end justify-center"
        style={{ height: `${height}%` }}
      >
        <span
          aria-label={tooltipLabel ?? `${value} on ${label}`}
          className={cn(
            "h-full w-6 rounded-t bg-neutral-800 transition-[height]",
            barClassName,
          )}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            setPos(null);
          }}
          onMouseMove={handleMove}
        />
      </div>

      {hovered && pos ? (
        <ChartTooltip
          className="-translate-x-1/2 -translate-y-full"
          style={{ left: pos.x, top: pos.y - 8 }}
        >
          {content}
        </ChartTooltip>
      ) : null}
    </div>
  );
}

export default Bar;
