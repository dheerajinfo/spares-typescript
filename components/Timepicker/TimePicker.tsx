import { useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";

import {
  TimePickerContext,
  type TimePickerContextValue,
  type TimeSelection,
  type TimeUnit,
} from "./TimePickerContext";

interface TimePickerProps {
  children: ReactNode;
  className?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  showSeconds?: boolean;
}

function parseTime(value?: string): TimeSelection {
  const [hour = "00", minute = "00", second = "00"] = (value || "").split(":");

  return {
    hour: hour.padStart(2, "0"),
    minute: minute.padStart(2, "0"),
    second: second.padStart(2, "0"),
  };
}

function formatTime(value: TimeSelection, showSeconds: boolean) {
  const time = [value.hour.padStart(2, "0"), value.minute.padStart(2, "0")];

  if (showSeconds) {
    time.push(value.second.padStart(2, "0"));
  }

  return time.join(":");
}

function TimePicker({
  children,
  className = "",
  value,
  defaultValue = "00:00:00",
  onChange,
  showSeconds = true,
}: TimePickerProps) {
  const [internalValue, setInternalValue] = useState<TimeSelection>(() =>
    parseTime(defaultValue),
  );

  const selected = value !== undefined ? parseTime(value) : internalValue;

  function setUnit(unit: TimeUnit, newValue: string) {
    const updated = {
      ...selected,
      [unit]: newValue,
    };

    if (value === undefined) {
      setInternalValue(updated);
    }

    onChange?.(formatTime(updated, showSeconds));
  }

  const contextValue: TimePickerContextValue = {
    selected,
    setUnit,
    showSeconds,
  };

  return (
    <TimePickerContext.Provider value={contextValue}>
      <div className={cn(className)}>{children}</div>
    </TimePickerContext.Provider>
  );
}

export default TimePicker;
