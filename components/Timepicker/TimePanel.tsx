import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/utils/cn";

import { useTimePicker, type TimeUnit } from "./TimePickerContext";

interface TimePanelProps {
  className?: string;
  onDone?: () => void;
}

function TimePanel({ className = "", onDone }: TimePanelProps) {
  const { selected, setUnit, showSeconds } = useTimePicker();

  const [draft, setDraft] = useState(selected);
  const [previousSelected, setPreviousSelected] = useState(selected);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  if (
    previousSelected.hour !== selected.hour ||
    previousSelected.minute !== selected.minute ||
    previousSelected.second !== selected.second
  ) {
    setPreviousSelected(selected);
    setDraft(selected);
  }

  const units: TimeUnit[] = showSeconds
    ? ["hour", "minute", "second"]
    : ["hour", "minute"];

  const limits: Record<TimeUnit, number> = {
    hour: 23,
    minute: 59,
    second: 59,
  };

  const handleChange = (unit: TimeUnit, value: string, index: number) => {
    if (!/^\d{0,2}$/.test(value)) return;
    if (value !== "" && Number(value) > limits[unit]) return;

    setDraft((previous) => ({ ...previous, [unit]: value }));

    if (value.length === 2) {
      setUnit(unit, value);

      if (index < units.length - 1) {
        inputRefs.current[index + 1]?.focus();
        inputRefs.current[index + 1]?.select();
      }
    }
  };

  const handleBlur = (unit: TimeUnit, value: string) => {
    const normalized = value.padStart(2, "0") || "00";

    setDraft((previous) => ({ ...previous, [unit]: normalized }));
    setUnit(unit, normalized);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === "Enter") {
      event.preventDefault();
      onDone?.();
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < units.length - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }

    if (
      event.key === "Backspace" &&
      event.currentTarget.value === "" &&
      index > 0
    ) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className={cn("flex flex-row items-baseline w-fit gap-8", className)}>
      <div className="flex items-center justify-center gap-2">
        {units.map((unit, index) => (
          <div key={unit} className="flex items-center gap-2">
            <input
              ref={(element) => {
                inputRefs.current[index] = element;
              }}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={2}
              aria-label={unit}
              placeholder="00"
              value={draft[unit]}
              className="h-8 w-8 rounded-md border border-neutral-200 bg-neutral-100 text-center text-sm text-neutral-900 outline-none focus:border-neutral-800 focus:ring-0"
              onChange={(event) =>
                handleChange(unit, event.target.value, index)
              }
              onKeyDown={(event) => handleKeyDown(event, index)}
              onBlur={(event) => handleBlur(unit, event.currentTarget.value)}
            />

            {index < units.length - 1 && (
              <span className="text-neutral-500">:</span>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="h-8 cursor-pointer rounded-md bg-neutral-900 px-4 text-xs font-medium text-neutral-000 transition-colors hover:bg-neutral-700"
        onClick={onDone}
      >
        Done
      </button>
    </div>
  );
}

export default TimePanel;
