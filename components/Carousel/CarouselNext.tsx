import { cn } from "@/utils/cn";
import RightCaretIcon from "@/icons/RightCaretIcon";
import { useCarousel } from "./CarouselContext";

interface CarouselNextProps {
  className?: string;
}

function CarouselNext({ className }: CarouselNextProps) {
  const { scroll } = useCarousel();

  return (
    <button
      type="button"
      aria-label="Next slide"
      onClick={() => scroll("next")}
      className={cn(
        "h-8 w-8 bg-neutral-000 hover:bg-neutral-100 active:bg-neutral-200 cursor-pointer rounded-md hidden md:inline-flex items-center justify-center",
        className,
      )}
    >
      <RightCaretIcon size="16px" />
    </button>
  );
}

export default CarouselNext;
