import { cn } from '@/utils/cn';

type RadioButtonProps = {
  id: string;
  name: string;
  value: string;
  selectedValue?: string;
  onChange?: (value: string) => void;
  className?: string;
};

function RadioButton({ id, name, value, selectedValue, onChange, className = '' }: RadioButtonProps) {
  return (
    <input
      id={id}
      type="radio"
      name={name} 
      value={value}
      checked={selectedValue === value}
      onChange={() => onChange?.(value)}
      className={cn("cursor-pointer appearance-none w-3 h-3 rounded-full border border-opacity-100", className)}
    />
  );
}

export default RadioButton;