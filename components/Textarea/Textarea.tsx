import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  className?: string;
};

function Textarea({
  value,
  onChange,
  placeholder = "Your Message",
  rows = 10,
  cols = 30,
  disabled = false,
  className,
  ...props
}: TextareaProps) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      cols={cols}
      disabled={disabled}
      className={cn(
        "border border-white/10 shadow-none rounded tracking-widest default:border-white default:shadow-none disabled:border disabled:border-black/5 resize-none",
        className,
      )}
      {...props}
    />
  );
}

export default Textarea;
