import type { MouseEvent } from "react";

type PieSliceProps = {
  cx: number;
  cy: number;
  r: number;
  startAngle: number;
  endAngle: number;
  fill: string;
  label?: string;
  onMouseEnter?: (event: MouseEvent<SVGElement>) => void;
  onMouseLeave?: () => void;
};

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angle = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
}

function PieSlice({ cx, cy, r, startAngle, endAngle, fill, label, onMouseEnter, onMouseLeave }: PieSliceProps) {
  const fullCircle = endAngle - startAngle >= 359.999;
  const common = {
    fill,
    "aria-label": label,
    onMouseEnter,
    onMouseLeave,
    className: "cursor-default transition-opacity hover:opacity-80",
  };
  if (fullCircle) {
    return <circle cx={cx} cy={cy} r={r} {...common} />;
  }
  return <path d={describeArc(cx, cy, r, startAngle, endAngle)} {...common} />;
}

export default PieSlice;
