import { useState, type MouseEvent } from "react";
import { cn } from "@/utils/cn";
import PieSlice from "./PieSlice";
import { ChartTooltip } from "@/blocks/ChartTooltip";

export type PieDatum = {
  label: string;
  value: number;
  color?: string;
};

type PieProps = {
  data: PieDatum[];
  size?: number;
  className?: string;
};

const DEFAULT_COLORS = ["#171717", "#525252", "#A3A3A3", "#D4D4D4", "#737373", "#404040"];

function Pie({ data, size = 220, className }: PieProps) {
  const [hovered, setHovered] = useState<{ label: string; value: number; x: number; y: number } | null>(null);
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2;

  let currentAngle = 0;

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setHovered((prev) => (prev ? { ...prev, x: event.clientX - rect.left, y: event.clientY - rect.top } : prev));
  };

  return (
    <div className={cn("relative inline-flex", className)} onMouseMove={handleMove} onMouseLeave={() => setHovered(null)}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="Pie chart"
        className="shrink-0"
      >
        {total === 0 ? (
          <circle cx={cx} cy={cy} r={r} fill="#E5E5E5" />
        ) : (
          data.map((item, index) => {
            const angle = (item.value / total) * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;
            currentAngle = endAngle;
            if (item.value <= 0) return null;
            return (
              <PieSlice
                key={item.label}
                cx={cx}
                cy={cy}
                r={r}
                startAngle={startAngle}
                endAngle={endAngle}
                fill={item.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                label={`${item.label}: ${item.value}`}
                onMouseEnter={(event) => {
                  const rect = (event.currentTarget.ownerSVGElement?.parentElement as HTMLDivElement | null)?.getBoundingClientRect();
                  if (!rect) {
                    setHovered({ label: item.label, value: item.value, x: cx, y: cy });
                    return;
                  }
                  setHovered({
                    label: item.label,
                    value: item.value,
                    x: event.clientX - rect.left,
                    y: event.clientY - rect.top,
                  });
                }}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })
        )}
      </svg>

      {hovered ? (
        <ChartTooltip
          className="-translate-x-1/2 -translate-y-full"
          style={{ left: hovered.x, top: hovered.y - 8 }}
        >
          {hovered.label}: {hovered.value}
        </ChartTooltip>
      ) : null}
    </div>
  );
}

export default Pie;
