import { useRef, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { CarouselContext } from "./CarouselContext";

interface CarouselProps {
  children: ReactNode;
  className?: string;
}

function Carousel({ children, className }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "prev" | "next") => {
    const container = scrollRef.current;

    if (!container) return;

    const firstItem = container.firstElementChild as HTMLElement | null;
    const itemWidth =
      firstItem?.getBoundingClientRect().width ?? container.clientWidth;

    const gap = parseFloat(window.getComputedStyle(container).columnGap) || 0;

    container.scrollBy({
      left: direction === "next" ? itemWidth + gap : -(itemWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <CarouselContext.Provider value={{ scrollRef, scroll }}>
      <div className={cn("relative w-full", className)}>{children}</div>
    </CarouselContext.Provider>
  );
}

export default Carousel;
