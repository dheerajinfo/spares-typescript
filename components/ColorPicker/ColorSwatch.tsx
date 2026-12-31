import { cn } from "@/utils/cn";

type ColorSwatchProps = {
  color: string;
  className?: string;
  label?: string;
};

function ColorSwatch({
  color,
  className,
  label = "Selected color",
}: ColorSwatchProps) {
  return (
    <div
      className={cn(
        "relative aspect-square h-6 shrink-0 overflow-hidden rounded-full",
        className,
      )}
      aria-label={label}
      role="img"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(45deg,#d4d4d4_25%,transparent_25%,transparent_75%,#d4d4d4_75%,#d4d4d4),linear-gradient(45deg,#d4d4d4_25%,transparent_25%,transparent_75%,#d4d4d4_75%,#d4d4d4)] bg-length-10px_10px bg-position-0_0,5px_5px"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

export default ColorSwatch;
