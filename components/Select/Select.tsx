import React, { useCallback, useState } from "react";
import { SelectContext } from "./SelectContext";
import { cn } from "@/utils/cn";

export type SelectProps = {
  children: React.ReactNode;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  multiple?: boolean;
  className?: string;
};

function Select({
  children,
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  className,
}: SelectProps) {
  const [open, setOpen] = useState(false);

  const [internalValue, setInternalValue] = useState<string[]>(
    defaultValue === undefined
      ? []
      : Array.isArray(defaultValue)
        ? defaultValue
        : [defaultValue],
  );

  const [options, setOptions] = useState<Record<string, React.ReactNode>>({});

  const selectedValues =
    value !== undefined
      ? Array.isArray(value)
        ? value
        : value
          ? [value]
          : []
      : internalValue;

  const registerOption = useCallback(
    (optionValue: string, label: React.ReactNode) => {
      setOptions((prev) => {
        if (prev[optionValue] === label) return prev;

        return {
          ...prev,
          [optionValue]: label,
        };
      });
    },
    [],
  );

  const selectValue = (nextValue: string) => {
    let updatedValues: string[];

    if (multiple) {
      updatedValues = selectedValues.includes(nextValue)
        ? selectedValues.filter((item) => item !== nextValue)
        : [...selectedValues, nextValue];
    } else {
      updatedValues = [nextValue];
      setOpen(false);
    }

    if (value === undefined) {
      setInternalValue(updatedValues);
    }

    onValueChange?.(multiple ? updatedValues : updatedValues[0]);
  };

  const selectedLabels = selectedValues
    .map((item) => options[item])
    .filter((item) => item !== undefined);

  return (
    <SelectContext.Provider
      value={{
        open,
        setOpen,
        multiple,
        selectedValues,
        selectedLabels,
        selectValue,
        registerOption,
      }}
    >
      <div className={cn("relative flex w-full", className)}>{children}</div>
    </SelectContext.Provider>
  );
}

Select.displayName = "Select";

export default Select;
