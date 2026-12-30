import React, { useEffect } from "react";
import { cn } from "@/utils/cn";
import { useSelect } from "./SelectContext";
import CheckmarkIcon from "@/icons/Checkmarkicon";

export type SelectItemProps = {
  children: React.ReactNode;
  value: string;
  className?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  shortcut?: string;
  showCheckmark?: boolean;
};

function SelectItem({
  children,
  value,
  className,
  disabled = false,
  icon,
  shortcut,
  showCheckmark = true,
}: SelectItemProps) {
  const { multiple, selectedValues, selectValue, registerOption } = useSelect();

  const selected = selectedValues.includes(value);

  useEffect(() => {
    registerOption(value, children);
  }, [value, children, registerOption]);

  return (
    <div
      role="option"
      aria-selected={selected}
      aria-disabled={disabled}
      tabIndex={-1}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => {
        if (!disabled) selectValue(value);
      }}
      className={cn(
        "flex items-center justify-between gap-3 w-full px-3 py-2 text-sm rounded cursor-pointer transition",
        "hover:bg-neutral-100",
        "focus:outline-none focus-visible:outline-none focus-visible:ring-0",
        selected && "bg-neutral-100 font-medium",
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <span className="flex items-center gap-2 min-w-0">
        {multiple && (
          <span
            className={cn(
              "flex h-4 w-4 shrink-0 items-center justify-center rounded border text-xs",
              selected
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-300",
            )}
          >
            {selected && "✓"}
          </span>
        )}

        {icon && <span className="shrink-0 text-neutral-500">{icon}</span>}

        <span className="truncate">{children}</span>
      </span>

      {shortcut ? (
        <span className="ml-auto shrink-0 text-xs text-neutral-400">
          {shortcut}
        </span>
      ) : selected && showCheckmark ? (
        <CheckmarkIcon
          size="14px"
          className="ml-auto shrink-0 text-neutral-900"
        />
      ) : null}
    </div>
  );
}

SelectItem.displayName = "SelectItem";

export default SelectItem;
