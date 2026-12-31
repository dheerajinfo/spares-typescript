import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { useSliderContext } from "./sliderContext";

export type SliderThumbProps = HTMLAttributes<HTMLDivElement>;

function SliderThumb({ className, style, ...props }: SliderThumbProps) {
  const { percent, disabled } = useSliderContext();

  return (
    <div
      className={cn(
        "absolute top-1/2 h-5 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-100 shadow-sm border border-neutral-200",
        disabled && "cursor-not-allowed",
        className,
      )}
      style={{ left: `${percent}%`, ...style }}
      {...props}
    />
  );
}

export default SliderThumb;
