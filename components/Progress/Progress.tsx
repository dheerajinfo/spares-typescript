import { cn } from "@/utils/cn";

interface ProgressProps {
  value: number;
  max: number;
  label?: string;
  variant?: "line" | "circular";
  className?: string;
}

function Progress({
  value,
  max,
  label,
  variant = "line",
  className,
}: ProgressProps) {
  const progress =
    max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  if (variant === "circular") {
    const radius = 5;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - progress / 100);

    return (
      <svg
        className={cn("h-3 w-3 shrink-0 text-neutral-800", className)}
        viewBox="0 0 12 12"
        role="img"
        aria-label={label || `${Math.round(progress)}% complete`}
      >
        <circle
          cx="6"
          cy="6"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="2"
        />
        <circle
          cx="6"
          cy="6"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 6 6)"
        />
      </svg>
    );
  }

  return (
    <div
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-neutral-000",
        className,
      )}
      role="progressbar"
      aria-label={label || "Progress"}
      aria-valuenow={Math.min(max, Math.max(0, value))}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-neutral-800 transition-[width] duration-300"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default Progress;
