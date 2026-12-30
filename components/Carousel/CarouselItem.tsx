import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type AspectRatio = "1/1" | "2/3" | "4/5" | "3/2" | "16/9";

interface CarouselItemProps {
  children: ReactNode;
  className?: string;
  ratio?: AspectRatio;
}

const aspectRatios: Record<AspectRatio, string> = {
  "1/1": "aspect-square",
  "2/3": "aspect-[2/3]",
  "4/5": "aspect-[4/5]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-video",
};

function CarouselItem({ children, className, ratio }: CarouselItemProps) {
  return (
    <div
      className={cn(
        "min-w-0 shrink-0 snap-start",
        ratio && aspectRatios[ratio],
        className,
      )}
    >
      {children}
    </div>
  );
}

export default CarouselItem;
