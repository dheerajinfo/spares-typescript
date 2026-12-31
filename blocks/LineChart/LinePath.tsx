import { cn } from "@/utils/cn";

export type LinePointDatum = { label: string; value: number };

type LinePathProps = {
  data: LinePointDatum[];
  max: number;
  className?: string;
  stroke?: string;
};

function LinePath({ data, max, className, stroke = "#171717" }: LinePathProps) {
  const safeMax = max > 0 ? max : 1;
  const width = 100;
  const height = 100;
  const points = data.map((item, index) => {
    const x = data.length === 1 ? width / 2 : (index / (data.length - 1)) * width;
    const y = height - (item.value / safeMax) * height;
    return { x, y };
  });
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <svg
      className={cn("absolute inset-0 h-full w-full overflow-visible", className)}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={d} fill="none" stroke={stroke} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default LinePath;
