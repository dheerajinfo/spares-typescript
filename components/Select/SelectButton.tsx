import React from "react";
import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { useSelect } from "./SelectContext";
import DownCaretIcon from "@/icons/DownCaretIcon";
import UpCaretIcon from "@/icons/UpCaretIcon";

const selectButtonVariants = cva(
  "flex items-center justify-between gap-3 w-full font-normal tracking-wide rounded-md border border-neutral-200 bg-white cursor-pointer transition hover:bg-neutral-50 focus:outline-none focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      size: {
        xs: "h-6 px-2 text-xs",
        sm: "h-8 px-3 text-sm",
        md: "h-12 px-4 text-base",
        lg: "h-14 px-5 text-base",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  },
);

export type SelectButtonProps = VariantProps<typeof selectButtonVariants> & {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

function SelectButton({
  children,
  className,
  size,
  disabled = false,
}: SelectButtonProps) {
  const { open, setOpen, multiple, selectedLabels } = useSelect();

  const hasSelection = selectedLabels.length > 0;

  return (
    <button
      type="button"
      tabIndex={-1}
      aria-haspopup="listbox"
      aria-expanded={open}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => setOpen(!open)}
      className={cn(selectButtonVariants({ size }), className)}
    >
      <span className="truncate">
        {hasSelection
          ? multiple
            ? selectedLabels.map((label, index) => (
                <React.Fragment key={index}>
                  {index > 0 && ", "}
                  {label}
                </React.Fragment>
              ))
            : selectedLabels[0]
          : children}
      </span>

      {open ? (
        <UpCaretIcon size="16px" className="shrink-0" />
      ) : (
        <DownCaretIcon size="16px" className="shrink-0" />
      )}
    </button>
  );
}

SelectButton.displayName = "SelectButton";

export default SelectButton;
