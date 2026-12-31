import { useState } from "react";
import { cn } from "@/utils/cn";
import RadialRing, { type RadialDatum } from "./RadialRing";
import { ChartTooltip } from "@/blocks/ChartTooltip";

type RadialChartProps = {
  data: RadialDatum[];
  size?: number;
  strokeWidth?: number;
  gap?: number;
  className?: string;
  centerLabel?: string;
  centerValue?: string;
};

const DEFAULT_COLORS = ["#171717", "#525252", "#A3A3A3", "#737373", "#404040"];

function RadialChart({
  data,
  size = 220,
  strokeWidth = 14,
  gap = 6,
  className,
  centerLabel,
  centerValue,
}: RadialChartProps) {
  const [hovered, setHovered] = useState<{ label: string; value: number; max: number; x: number; y: number } | null>(null);
  const cx = size / 2;
  const cy = size / 2;
  const outerRadius = size / 2 - strokeWidth / 2;


  return (
    <div
      className={cn("relative inline-flex", className)}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setHovered((prev) => (prev ? { ...prev, x: event.clientX - rect.left, y: event.clientY - rect.top } : prev));
      }}
      onMouseLeave={() => setHovered(null)}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Radial chart" className="shrink-0">
        {data.map((item, index) => {
          const radius = outerRadius - index * (strokeWidth + gap);
          if (radius <= 0) return null;
          const max = item.max ?? 100;
          return (
            <RadialRing
              key={item.label}
              cx={cx}
              cy={cy}
              radius={radius}
              strokeWidth={strokeWidth}
              value={item.value}
              max={max}
              color={item.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
              label={`${item.label}: ${item.value} of ${max}`}
              onMouseEnter={(event) => {
                const rect = (event.currentTarget.ownerSVGElement?.parentElement as HTMLDivElement | null)?.getBoundingClientRect();
                setHovered({
                  label: item.label,
                  value: item.value,
                  max,
                  x: rect ? event.clientX - rect.left : cx,
                  y: rect ? event.clientY - rect.top : cy,
                });
              }}
              onMouseLeave={() => setHovered(null)}
            />
          );
        })}

        {centerValue ? (
          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" className="fill-neutral-900 text-xl font-semibold">
            {centerValue}
          </text>
        ) : null}
        {centerLabel ? (
          <text x={cx} y={cy + (centerValue ? 18 : 0)} textAnchor="middle" dominantBaseline="middle" className="fill-neutral-500 text-xs">
            {centerLabel}
          </text>
        ) : null}
      </svg>

      {hovered ? (
        <ChartTooltip
          className="-translate-x-1/2 -translate-y-full"
          style={{ left: hovered.x, top: hovered.y - 8 }}
        >
          {hovered.label}: {hovered.value}/{hovered.max}
        </ChartTooltip>
      ) : null}
    </div>
  );
}

export default RadialChart;


