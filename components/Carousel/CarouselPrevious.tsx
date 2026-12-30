import { cn } from "@/utils/cn";
import LeftCaretIcon from "@/icons/LeftCaretIcon";
import { useCarousel } from "./CarouselContext";

interface CarouselPreviousProps {
  className?: string;
}

function CarouselPrevious({ className }: CarouselPreviousProps) {
  const { scroll } = useCarousel();

  return (
    <button
      type="button"
      aria-label="Previous slide"
      onClick={() => scroll("prev")}
      className={cn(
        "h-8 w-8 bg-neutral-000 hover:bg-neutral-100 active:bg-neutral-200 cursor-pointer rounded-md hidden md:inline-flex items-center justify-center",
        className,
      )}
    >
      <LeftCaretIcon size="16px" />
    </button>
  );
}

export default CarouselPrevious;
