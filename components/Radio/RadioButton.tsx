import { cn } from "@/utils/cn";

type RadioButtonProps = {
  id: string;
  name: string;
  value: string;
  selectedValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

function RadioButton({
  id,
  name,
  value,
  selectedValue,
  onChange,
  disabled = false,
  className = "",
}: RadioButtonProps) {
  const isControlled = selectedValue !== undefined;

  return (
    <input
      id={id}
      type="radio"
      name={name}
      value={value}
      {...(isControlled ? { checked: selectedValue === value } : {})}
      onChange={() => onChange?.(value)}
      disabled={disabled}
      className={cn(
        "h-4 w-4 shrink-0 cursor-pointer appearance-none rounded-full border border-neutral-300 bg-white transition-colors",
        "checked:border-neutral-500 checked:bg-neutral-500 checked:shadow-[inset_0_0_0_3px_white]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    />
  );
}

export default RadioButton;
