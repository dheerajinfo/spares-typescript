import { useState } from "react";
import { cn } from "@/utils/cn";

type ToggleSwitchProps = {
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
};

function ToggleSwitch({
  defaultChecked = false,
  onChange,
  className,
  disabled = false,
}: ToggleSwitchProps) {
  const [checked, setChecked] = useState(defaultChecked);

  const handleToggle = () => {
    if (disabled) return;

    const newChecked = !checked;
    setChecked(newChecked);
    onChange?.(newChecked);
  };

  return (
    <button
      onClick={handleToggle}
      disabled={disabled}
      className={cn(
        "flex h-6 w-9 items-center rounded-full p-1 transition-colors",
        checked ? "bg-black" : "bg-black/30",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className
      )}
    >
      <div
        className={cn(
          "h-4 w-4 transform rounded-full bg-white shadow-md transition-transform",
          checked ? "translate-x-3" : "translate-x-0"
        )}
      />
    </button>
  );
}

export default ToggleSwitch;