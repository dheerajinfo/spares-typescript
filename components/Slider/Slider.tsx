import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import SliderContext from "./sliderContext";
import SliderTrack from "./SliderTrack";
import SliderThumb from "./SliderThumb";

export type SliderProps = {
  label?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  showValue?: boolean;
  formatValue?: (value: number) => string;
  disabled?: boolean;
  className?: string;
  id?: string;
  children?: ReactNode;
};

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function snap(value: number, min: number, step: number) {
  if (step <= 0) return value;
  return Math.round((value - min) / step) * step + min;
}

function Slider({
  label,
  value,
  defaultValue = 0,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  showValue = true,
  formatValue,
  disabled = false,
  className,
  id,
  children,
}: SliderProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const clamped = clamp(current, min, max);
  const percent = max === min ? 0 : ((clamped - min) / (max - min)) * 100;
  const display = formatValue ? formatValue(clamped) : String(clamped);

  const commit = (next: number) => {
    const snapped = clamp(snap(next, min, step), min, max);
    if (value === undefined) setInternal(snapped);
    onChange?.(snapped);
  };

  const setFromPointer = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    commit(min + ratio * (max - min));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
    setFromPointer(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (!(event.currentTarget as HTMLDivElement).hasPointerCapture(event.pointerId)) return;
    setFromPointer(event.clientX);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = clamped + step;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = clamped - step;
    if (event.key === "Home") next = min;
    if (event.key === "End") next = max;
    if (next === null) return;
    event.preventDefault();
    commit(next);
  };

  return (
    <SliderContext.Provider value={{ min, max, step, value: clamped, percent, disabled }}>
      <div className={cn("flex w-full max-w-sm flex-col gap-2", className)}>
        {(label || showValue) && (
          <div className="flex items-center justify-between gap-3">
            {label ? (
              <label id={`${inputId}-label`} className="text-sm font-medium text-neutral-800">
                {label}
              </label>
            ) : (
              <span />
            )}
            {showValue ? <span className="text-sm text-neutral-600">{display}</span> : null}
          </div>
        )}

        <div
          ref={trackRef}
          className={cn("relative flex h-3 w-full touch-none items-center", disabled ? "cursor-not-allowed" : "cursor-pointer")}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onKeyDown={handleKeyDown}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-labelledby={label ? `${inputId}-label` : undefined}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={clamped}
          aria-disabled={disabled || undefined}
        >
          {children ?? (
            <SliderTrack>
              <SliderThumb />
            </SliderTrack>
          )}
        </div>
      </div>
    </SliderContext.Provider>
  );
}

export default Slider;
