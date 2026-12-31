import { cn } from "@/utils/cn";

type SavedSwatchesProps = {
  swatches: string[];
  current: string;
  onSelect: (color: string) => void;
  onAdd: () => void;
  onRemove?: (color: string) => void;
  className?: string;
};

function SavedSwatches({
  swatches,
  current,
  onSelect,
  onAdd,
  onRemove,
  className,
}: SavedSwatchesProps) {
  const selected =
    swatches.find((c) => c.toLowerCase() === current.toLowerCase()) ?? null;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-neutral-700">Saved</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onAdd}
            className="py-1 text-xs text-neutral-700 hover:bg-neutral-50"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => selected && onRemove?.(selected)}
            disabled={!selected || !onRemove}
            className="py-1 text-xs text-neutral-700 hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Remove
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {swatches.map((color, index) => {
          const isSelected = current.toLowerCase() === color.toLowerCase();
          return (
            <button
              key={`${color}-${index}`}
              type="button"
              onClick={() => onSelect(color)}
              aria-label={`Select saved color ${color}`}
              aria-pressed={isSelected}
              className={cn(
                "relative h-5 w-5 overflow-hidden rounded-full",
                isSelected ? "ring-2 ring-offset-4 ring-neutral-300" : "",
              )}
              title={color}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(45deg,#d4d4d4_25%,transparent_25%,transparent_75%,#d4d4d4_75%,#d4d4d4_75%),linear-gradient(45deg,#d4d4d4_25%,transparent_25%,transparent_75%,#d4d4d4_75%,#d4d4d4)] bg-[length:8px_8px] bg-[position:0_0,4px_4px]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0"
                style={{ backgroundColor: color }}
              />
            </button>
          );
        })}
        {swatches.length === 0 ? (
          <p className="text-xs text-neutral-500">No saved swatches yet.</p>
        ) : null}
      </div>
    </div>
  );
}

export default SavedSwatches;
