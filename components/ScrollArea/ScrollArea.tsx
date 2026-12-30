import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/utils/cn";

export type ScrollAreaProps = {
  children: ReactNode;
  className?: string;
  viewportClassName?: string;
  orientation?: "vertical" | "horizontal" | "both";
  scrollbar?: "always" | "hover" | "hidden";
  buttons?: "show" | "hide";
  scrollbarSize?: number;
  buttonSize?: number;
  scrollStep?: number;
} & Omit<HTMLAttributes<HTMLDivElement>, "children">;

type ScrollMetrics = {
  scrollSize: number;
  clientSize: number;
  scrollPosition: number;
};

type DragState = {
  axis: "vertical" | "horizontal";
  startPointer: number;
  startScroll: number;
};

const INITIAL_METRICS: ScrollMetrics = {
  scrollSize: 0,
  clientSize: 0,
  scrollPosition: 0,
};

function ScrollArrow({
  direction,
}: {
  direction: "up" | "down" | "left" | "right";
}) {
  const rotation = {
    right: 0,
    down: 90,
    left: 180,
    up: 270,
  }[direction];

  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <path
        d="M4.5 2.5L8 6L4.5 9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScrollArea({
  children,
  className,
  viewportClassName,
  orientation = "vertical",
  scrollbar = "hover",
  buttons = "hide",
  scrollbarSize = 6,
  buttonSize = 18,
  scrollStep = 40,
  onMouseEnter,
  onMouseLeave,
  ...props
}: ScrollAreaProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const verticalTrackRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const dragRef = useRef<DragState | null>(null);

  const [verticalMetrics, setVerticalMetrics] =
    useState<ScrollMetrics>(INITIAL_METRICS);

  const [horizontalMetrics, setHorizontalMetrics] =
    useState<ScrollMetrics>(INITIAL_METRICS);

  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  const canScrollVertically =
    orientation === "vertical" || orientation === "both";

  const canScrollHorizontally =
    orientation === "horizontal" || orientation === "both";

  const hasButtons = buttons === "show";

  // Measure viewport and content dimensions.
  const updateMetrics = useCallback(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    setVerticalMetrics({
      scrollSize: viewport.scrollHeight,
      clientSize: viewport.clientHeight,
      scrollPosition: viewport.scrollTop,
    });

    setHorizontalMetrics({
      scrollSize: viewport.scrollWidth,
      clientSize: viewport.clientWidth,
      scrollPosition: viewport.scrollLeft,
    });
  }, []);

  // Observe viewport and content changes.
  useEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;

    if (!viewport) return;

    updateMetrics();

    const resizeObserver = new ResizeObserver(updateMetrics);

    resizeObserver.observe(viewport);

    if (content) {
      resizeObserver.observe(content);
    }

    const mutationObserver = new MutationObserver(updateMetrics);

    mutationObserver.observe(viewport, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
    });

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [children, updateMetrics]);

  // Update metrics during native scrolling.
  const handleScroll = () => {
    updateMetrics();
  };

  // Calculate thumb size.
  const getThumbSize = (metrics: ScrollMetrics, trackSize: number) => {
    if (trackSize <= 0 || metrics.clientSize <= 0 || metrics.scrollSize <= 0) {
      return 0;
    }

    const calculatedSize =
      (metrics.clientSize / metrics.scrollSize) * trackSize;

    return Math.min(trackSize, Math.max(24, calculatedSize));
  };

  // Calculate thumb position.
  const getThumbPosition = (metrics: ScrollMetrics, trackSize: number) => {
    const thumbSize = getThumbSize(metrics, trackSize);

    const maxScroll = metrics.scrollSize - metrics.clientSize;
    const maxThumbPosition = trackSize - thumbSize;

    if (maxScroll <= 0 || maxThumbPosition <= 0) {
      return 0;
    }

    return (metrics.scrollPosition / maxScroll) * maxThumbPosition;
  };

  // Increment and decrement scrolling.
  const scrollBy = (axis: "vertical" | "horizontal", amount: number) => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    if (axis === "vertical") {
      viewport.scrollBy({
        top: amount,
        behavior: "smooth",
      });
    } else {
      viewport.scrollBy({
        left: amount,
        behavior: "smooth",
      });
    }
  };

  // Start dragging the thumb.
  const startDrag = (
    event: ReactPointerEvent<HTMLDivElement>,
    axis: "vertical" | "horizontal",
  ) => {
    event.preventDefault();
    event.stopPropagation();

    const viewport = viewportRef.current;

    if (!viewport) return;

    dragRef.current = {
      axis,
      startPointer: axis === "vertical" ? event.clientY : event.clientX,
      startScroll:
        axis === "vertical" ? viewport.scrollTop : viewport.scrollLeft,
    };

    event.currentTarget.setPointerCapture(event.pointerId);

    setDragging(true);
  };

  // Handle thumb dragging.
  const handleDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    const drag = dragRef.current;

    if (!viewport || !drag) return;

    const isVertical = drag.axis === "vertical";

    const track = isVertical
      ? verticalTrackRef.current
      : horizontalTrackRef.current;

    if (!track) return;

    const metrics = isVertical ? verticalMetrics : horizontalMetrics;

    const trackSize = isVertical ? track.clientHeight : track.clientWidth;

    const thumbSize = getThumbSize(metrics, trackSize);

    const maxThumbPosition = trackSize - thumbSize;
    const maxScroll = metrics.scrollSize - metrics.clientSize;

    if (maxThumbPosition <= 0 || maxScroll <= 0) return;

    const currentPointer = isVertical ? event.clientY : event.clientX;

    const pointerDelta = currentPointer - drag.startPointer;

    const scrollDelta = (pointerDelta / maxThumbPosition) * maxScroll;

    if (isVertical) {
      viewport.scrollTop = drag.startScroll + scrollDelta;
    } else {
      viewport.scrollLeft = drag.startScroll + scrollDelta;
    }
  };

  // Stop dragging.
  const stopDrag = () => {
    dragRef.current = null;
    setDragging(false);
  };

  // Click on the track to jump to a position.
  const handleTrackClick = (
    event: ReactPointerEvent<HTMLDivElement>,
    axis: "vertical" | "horizontal",
  ) => {
    if (event.target !== event.currentTarget) return;

    const viewport = viewportRef.current;

    if (!viewport) return;

    const isVertical = axis === "vertical";
    const rect = event.currentTarget.getBoundingClientRect();

    const metrics = isVertical ? verticalMetrics : horizontalMetrics;

    const trackSize = isVertical ? rect.height : rect.width;

    const pointerPosition = isVertical
      ? event.clientY - rect.top
      : event.clientX - rect.left;

    const thumbSize = getThumbSize(metrics, trackSize);
    const maxThumbPosition = trackSize - thumbSize;

    if (maxThumbPosition <= 0) return;

    const thumbPosition = Math.max(
      0,
      Math.min(maxThumbPosition, pointerPosition - thumbSize / 2),
    );

    const progress = thumbPosition / maxThumbPosition;

    const nextScroll = progress * (metrics.scrollSize - metrics.clientSize);

    if (isVertical) {
      viewport.scrollTo({
        top: nextScroll,
        behavior: "smooth",
      });
    } else {
      viewport.scrollTo({
        left: nextScroll,
        behavior: "smooth",
      });
    }
  };

  const hasVerticalOverflow =
    canScrollVertically &&
    verticalMetrics.scrollSize > verticalMetrics.clientSize;

  const hasHorizontalOverflow =
    canScrollHorizontally &&
    horizontalMetrics.scrollSize > horizontalMetrics.clientSize;

  const showScrollbar = scrollbar === "always" || hovered || dragging;

  // Calculate track dimensions from React state.
  // No ref.current access during render.
  const verticalTrackSize = Math.max(
    0,
    verticalMetrics.clientSize -
      (hasButtons ? buttonSize * 2 : 0) -
      (hasHorizontalOverflow
        ? hasButtons
          ? buttonSize
          : scrollbarSize + 4
        : 0),
  );

  const horizontalTrackSize = Math.max(
    0,
    horizontalMetrics.clientSize -
      (hasButtons ? buttonSize * 2 : 0) -
      (hasVerticalOverflow ? (hasButtons ? buttonSize : scrollbarSize + 4) : 0),
  );

  const verticalThumbSize = getThumbSize(verticalMetrics, verticalTrackSize);

  const horizontalThumbSize = getThumbSize(
    horizontalMetrics,
    horizontalTrackSize,
  );

  const verticalThumbPosition = getThumbPosition(
    verticalMetrics,
    verticalTrackSize,
  );

  const horizontalThumbPosition = getThumbPosition(
    horizontalMetrics,
    horizontalTrackSize,
  );

  const verticalAtStart = verticalMetrics.scrollPosition <= 0;

  const verticalAtEnd =
    verticalMetrics.scrollPosition >=
    verticalMetrics.scrollSize - verticalMetrics.clientSize - 1;

  const horizontalAtStart = horizontalMetrics.scrollPosition <= 0;

  const horizontalAtEnd =
    horizontalMetrics.scrollPosition >=
    horizontalMetrics.scrollSize - horizontalMetrics.clientSize - 1;

  return (
    <div
      {...props}
      className={cn("relative overflow-hidden", className)}
      onMouseEnter={(event) => {
        setHovered(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        setHovered(false);
        onMouseLeave?.(event);
      }}
    >
      {/* Scrollable viewport */}
      <div
        ref={viewportRef}
        onScroll={handleScroll}
        className={cn(
          "scroll-area-viewport h-full w-full",
          canScrollVertically ? "overflow-y-auto" : "overflow-y-hidden",
          canScrollHorizontally ? "overflow-x-auto" : "overflow-x-hidden",
          viewportClassName,
        )}
      >
        <div ref={contentRef} className="min-w-0 min-h-0">
          {children}
        </div>
      </div>

      {scrollbar !== "hidden" && (
        <>
          {/* Vertical scrollbar */}
          {hasVerticalOverflow && (
            <div
              className={cn(
                "absolute right-0 top-0 z-10 flex flex-col items-center",
                "transition-opacity duration-150",
                showScrollbar ? "opacity-100" : "opacity-0",
                !showScrollbar && "pointer-events-none",
              )}
              style={{
                width: hasButtons ? buttonSize : scrollbarSize + 4,
                bottom: hasHorizontalOverflow
                  ? hasButtons
                    ? buttonSize
                    : scrollbarSize + 4
                  : 0,
              }}
            >
              {hasButtons && (
                <button
                  type="button"
                  aria-label="Scroll up"
                  disabled={verticalAtStart}
                  onClick={() => scrollBy("vertical", -scrollStep)}
                  className="flex shrink-0 items-center justify-center text-neutral-500 hover:text-neutral-900 disabled:opacity-30 disabled:pointer-events-none"
                  style={{
                    width: buttonSize,
                    height: buttonSize,
                  }}
                >
                  <ScrollArrow direction="up" />
                </button>
              )}

              {/* Vertical track */}
              <div
                ref={verticalTrackRef}
                onPointerDown={(event) => handleTrackClick(event, "vertical")}
                className="relative flex-1 w-full rounded-full bg-neutral-200"
              >
                <div
                  onPointerDown={(event) => startDrag(event, "vertical")}
                  onPointerMove={handleDrag}
                  onPointerUp={stopDrag}
                  onPointerCancel={stopDrag}
                  onLostPointerCapture={stopDrag}
                  className="absolute left-1/2 -translate-x-1/2 rounded-full bg-neutral-500 hover:bg-neutral-700"
                  style={{
                    width: scrollbarSize,
                    height: verticalThumbSize,
                    top: verticalThumbPosition,
                    cursor: "default",
                    touchAction: "none",
                  }}
                />
              </div>

              {hasButtons && (
                <button
                  type="button"
                  aria-label="Scroll down"
                  disabled={verticalAtEnd}
                  onClick={() => scrollBy("vertical", scrollStep)}
                  className="flex shrink-0 items-center justify-center text-neutral-500 hover:text-neutral-900 disabled:opacity-30 disabled:pointer-events-none"
                  style={{
                    width: buttonSize,
                    height: buttonSize,
                  }}
                >
                  <ScrollArrow direction="down" />
                </button>
              )}
            </div>
          )}

          {/* Horizontal scrollbar */}
          {hasHorizontalOverflow && (
            <div
              className={cn(
                "absolute bottom-0 left-0 z-10 flex items-center",
                "transition-opacity duration-150",
                showScrollbar ? "opacity-100" : "opacity-0",
                !showScrollbar && "pointer-events-none",
              )}
              style={{
                height: hasButtons ? buttonSize : scrollbarSize + 4,
                right: hasVerticalOverflow
                  ? hasButtons
                    ? buttonSize
                    : scrollbarSize + 4
                  : 0,
              }}
            >
              {hasButtons && (
                <button
                  type="button"
                  aria-label="Scroll left"
                  disabled={horizontalAtStart}
                  onClick={() => scrollBy("horizontal", -scrollStep)}
                  className="flex shrink-0 items-center justify-center text-neutral-500 hover:text-neutral-900 disabled:opacity-30 disabled:pointer-events-none"
                  style={{
                    width: buttonSize,
                    height: buttonSize,
                  }}
                >
                  <ScrollArrow direction="left" />
                </button>
              )}

              {/* Horizontal track */}
              <div
                ref={horizontalTrackRef}
                onPointerDown={(event) => handleTrackClick(event, "horizontal")}
                className="relative flex-1 h-full rounded-full bg-neutral-200"
              >
                <div
                  onPointerDown={(event) => startDrag(event, "horizontal")}
                  onPointerMove={handleDrag}
                  onPointerUp={stopDrag}
                  onPointerCancel={stopDrag}
                  onLostPointerCapture={stopDrag}
                  className="absolute top-1/2 -translate-y-1/2 rounded-full bg-neutral-500 hover:bg-neutral-700"
                  style={{
                    height: scrollbarSize,
                    width: horizontalThumbSize,
                    left: horizontalThumbPosition,
                    cursor: "default",
                    touchAction: "none",
                  }}
                />
              </div>

              {hasButtons && (
                <button
                  type="button"
                  aria-label="Scroll right"
                  disabled={horizontalAtEnd}
                  onClick={() => scrollBy("horizontal", scrollStep)}
                  className="flex shrink-0 items-center justify-center text-neutral-500 hover:text-neutral-900 disabled:opacity-30 disabled:pointer-events-none"
                  style={{
                    width: buttonSize,
                    height: buttonSize,
                  }}
                >
                  <ScrollArrow direction="right" />
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ScrollArea;
