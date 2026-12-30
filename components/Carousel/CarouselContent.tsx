import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useCarousel } from "./CarouselContext";

interface CarouselContentProps {
  children: ReactNode;
  className?: string;
}

function CarouselContent({ children, className }: CarouselContentProps) {
  const { scrollRef } = useCarousel();

  return (
    <div
      ref={scrollRef}
      className={cn(
        "flex w-full gap-4 overflow-x-auto scroll-smooth",
        "snap-x snap-mandatory overscroll-x-contain",
        "scrollbar-none",
        className,
      )}
    >
      {children}
    </div>
  );
}

export default CarouselContent;
