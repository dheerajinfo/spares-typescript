import { createContext, useContext, type RefObject } from "react";

interface CarouselContextType {
  scrollRef: RefObject<HTMLDivElement | null>;
  scroll: (direction: "prev" | "next") => void;
}

export const CarouselContext = createContext<CarouselContextType | null>(null);

export function useCarousel() {
  const context = useContext(CarouselContext);

  if (!context) {
    throw new Error("Carousel components must be used within Carousel.");
  }

  return context;
}
