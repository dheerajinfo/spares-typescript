import { createContext, useContext } from "react";

export interface TimeSelection {
  hour: string;
  minute: string;
  second: string;
}

export type TimeUnit = keyof TimeSelection;

export interface TimePickerContextValue {
  selected: TimeSelection;
  setUnit: (unit: TimeUnit, value: string) => void;
  showSeconds: boolean;
}

export const TimePickerContext = createContext<TimePickerContextValue | null>(
  null,
);

export function useTimePicker() {
  const context = useContext(TimePickerContext);

  if (!context) {
    throw new Error("TimePicker components must be used inside TimePicker.");
  }

  return context;
}
