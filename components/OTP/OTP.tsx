import {
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";
import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";

const otpVariants = cva(
  "flex items-center justify-center text-center font-normal outline-none transition-all border border-neutral-200 bg-white text-neutral-900 focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/30 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-9 w-9 text-sm rounded-sm",
        md: "h-11 w-11 text-base rounded-md",
        lg: "h-14 w-14 text-lg rounded-md",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type OTPProps = {
  length?: number;
  size?: "sm" | "md" | "lg";
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
  type?: "number" | "text";
};

function OTP({
  length = 6,
  size = "md",
  value,
  defaultValue = "",
  onChange,
  disabled = false,
  className,
  inputClassName,
  type = "number",
}: OTPProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const currentValue = value ?? internalValue;

  const updateValue = (nextValue: string) => {
    const sanitized =
      type === "number"
        ? nextValue.replace(/\D/g, "")
        : nextValue.replace(/\s/g, "");

    const next = sanitized.slice(0, length);

    setInternalValue(next);
    onChange?.(next);

    return next;
  };

  const handleChange = (index: number, inputValue: string) => {
    const characters =
      type === "number" ? inputValue.replace(/\D/g, "") : inputValue;

    const next = currentValue.split("");

    if (!characters) {
      next[index] = "";
      updateValue(next.join(""));
      return;
    }

    characters
      .slice(0, length - index)
      .split("")
      .forEach((character, i) => {
        next[index + i] = character;
      });

    updateValue(next.join(""));

    if (characters.length > 1) {
      inputs.current[Math.min(index + characters.length, length - 1)]?.focus();
    } else if (index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace") {
      if (currentValue[index]) {
        const next = currentValue.split("");
        next[index] = "";
        updateValue(next.join(""));
      } else if (index > 0) {
        inputs.current[index - 1]?.focus();
      }
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();

    const pasted = event.clipboardData.getData("text");
    const next = updateValue(pasted);

    inputs.current[Math.min(next.length, length - 1)]?.focus();
  };

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      onPaste={handlePaste}
    >
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(element) => {
            inputs.current[index] = element;
          }}
          type="text"
          inputMode={type === "number" ? "numeric" : "text"}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          value={currentValue[index] ?? ""}
          disabled={disabled}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          className={cn(otpVariants({ size }), inputClassName)}
        />
      ))}
    </div>
  );
}

export default OTP;
