import { createContext, useContext } from "react";
import type { ReactNode } from "react";

export type SelectContextType = {
  open: boolean;
  setOpen: (open: boolean) => void;
  multiple: boolean;
  selectedValues: string[];
  selectedLabels: ReactNode[];
  selectValue: (value: string) => void;
  registerOption: (value: string, label: ReactNode) => void;
};

export const SelectContext = createContext<SelectContextType | null>(null);

export function useSelect() {
  const context = useContext(SelectContext);

  if (!context) {
    throw new Error("Select components must be used inside Select");
  }

  return context;
}
