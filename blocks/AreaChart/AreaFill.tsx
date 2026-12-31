import { cn } from "@/utils/cn";

export type AreaPointDatum = { label: string; value: number };

type AreaFillProps = {
  data: AreaPointDatum[];
  max: number;
  className?: string;
  stroke?: string;
  fill?: string;
};

function AreaFill({ data, max, className, stroke = "#171717", fill = "rgba(23,23,23,0.12)" }: AreaFillProps) {
  const safeMax = max > 0 ? max : 1;
  const width = 100;
  const height = 100;
  const points = data.map((item, index) => {
    const x = data.length === 1 ? width / 2 : (index / (data.length - 1)) * width;
    const y = height - (item.value / safeMax) * height;
    return { x, y };
  });
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const area = `${line} L ${points[points.length - 1]?.x ?? 0} ${height} L ${points[0]?.x ?? 0} ${height} Z`;

  return (
    <svg className={cn("absolute inset-0 h-full w-full overflow-visible", className)} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={area} fill={fill} />
      <path d={line} fill="none" stroke={stroke} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default AreaFill;
