import { useState } from "react";
import { cn } from "@/utils/cn";

type CheckboxProps = {
  className?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
};

function Checkbox({
  className,
  checked,
  defaultChecked = false,
  onChange,
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isChecked =
    checked !== undefined ? checked : internalChecked;

  function handleToggle() {
    const next = !isChecked;

    if (checked === undefined) {
      setInternalChecked(next);
    }

    onChange?.(next);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-checked={isChecked}
      role="checkbox"
      className={cn(
        "relative flex h-4 w-4 items-center justify-center rounded-sm border transition-all cursor-pointer",
        "border-neutral-300",
        isChecked && "bg-neutral-500 border-neutral-500 cursor-pointer",
        className
      )}
    >
      {isChecked && (
        <svg
          width="7"
          height="7"
          viewBox="0 0 7 7"
          fill="none"
          className="absolute inset-0 m-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.5 4.73539L1.91176 6.5L6.5 0.5"
            stroke="#F7F7F7"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

export default Checkbox;