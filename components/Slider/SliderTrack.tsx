import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useSliderContext } from "./sliderContext";

export type SliderTrackProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

function SliderTrack({ className, children, ...props }: SliderTrackProps) {
  const { percent, disabled } = useSliderContext();

  return (
    <div
      className={cn(
        "relative h-1.5 w-full rounded-full bg-neutral-200",
        disabled && "opacity-50",
        className,
      )}
      {...props}
    >
      <div
        className="absolute left-0 top-0 h-full rounded-full bg-neutral-900"
        style={{ width: `${percent}%` }}
      />
      {children}
    </div>
  );
}

export default SliderTrack;
