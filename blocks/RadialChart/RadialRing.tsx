import type { MouseEvent } from "react";

export type RadialDatum = { label: string; value: number; max?: number; color?: string };

type RadialRingProps = {
  cx: number;
  cy: number;
  radius: number;
  strokeWidth: number;
  value: number;
  max: number;
  color: string;
  trackColor?: string;
  label?: string;
  onMouseEnter?: (event: MouseEvent<SVGGElement>) => void;
  onMouseLeave?: () => void;
};

function RadialRing({
  cx,
  cy,
  radius,
  strokeWidth,
  value,
  max,
  color,
  trackColor = "#E5E5E5",
  label,
  onMouseEnter,
  onMouseLeave,
}: RadialRingProps) {
  const safeMax = max > 0 ? max : 1;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(value / safeMax, 0), 1);
  const dashOffset = circumference * (1 - progress);

  return (
    <g aria-label={label} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <circle cx={cx} cy={cy} r={radius} fill="none" stroke={trackColor} strokeWidth={strokeWidth} />
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
        className="transition-[stroke-dashoffset]"
      />
    </g>
  );
}

export default RadialRing;
