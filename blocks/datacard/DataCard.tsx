import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Inline } from "@/layouts/Inline";
import { Stack } from "@/layouts/Stack";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/Badge";

function MetricsInfo({
  label,
  content,
  placement = "auto",
}: {
  label: string;
  content: string;
  placement?: "auto" | "top";
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);

  function measurePosition() {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const width = Math.min(256, Math.max(0, window.innerWidth - 16));
    const estimatedHeight = 120;
    const left = Math.max(
      8,
      Math.min(rect.right - width, window.innerWidth - width - 8),
    );
    if (placement === "top") return { top: rect.top - 4, left, width };
    const below = rect.bottom + 8;
    const top =
      below + estimatedHeight <= window.innerHeight
        ? below
        : Math.max(8, rect.top - estimatedHeight - 8);
    return { top, left, width };
  }

  function showTooltip() {
    setPosition(measurePosition());
    setOpen(true);
  }

  useEffect(() => {
    if (!open) return;

    function updatePosition() {
      setPosition(measurePosition());
    }

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, placement]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={`About ${label}`}
        aria-describedby={
          open ? `metric-info-${label.replace(/\W+/g, "-")}` : undefined
        }
        onMouseEnter={showTooltip}
        onMouseLeave={() => setOpen(false)}
        onFocus={showTooltip}
        onBlur={() => setOpen(false)}
        className="h-5 w-5 rounded bg-transparent p-0 text-xs font-medium text-neutral-500 hover:bg-primary-000 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-400"
      >
        i
      </button>
      {open &&
        position &&
        createPortal(
          <div
            id={`metric-info-${label.replace(/\W+/g, "-")}`}
            role="tooltip"
            style={
              placement === "top"
                ? {
                    position: "fixed",
                    top: position.top,
                    left: position.left,
                    width: position.width,
                    transform: "translateY(-100%)",
                  }
                : {
                    position: "fixed",
                    top: position.top,
                    left: position.left,
                    width: position.width,
                  }
            }
            className="pointer-events-none z-[10000] rounded bg-neutral-800 px-3 py-2 text-left text-xs leading-5 text-white shadow-lg"
          >
            {content}
          </div>,
          document.body,
        )}
    </>
  );
}

type DataCardProps = {
  metrics: string;
  metricsValue: number;
  supportingValue?: string;
  supportingValueClassName?: string;
  infoTooltip?: string;
  infoTooltipPlacement?: "auto" | "top";
  className?: string;
  supportingValueLayout?: "spread" | "inline";
};

function DataCard({
  metrics,
  metricsValue,
  supportingValue,
  supportingValueClassName,
  infoTooltip,
  infoTooltipPlacement = "auto",
  className,
  supportingValueLayout = "spread",
}: DataCardProps) {
  return (
    <Stack
      className={cn(
        "w-full h-full bg-white p-4 justify-between gap-4",
        className,
      )}
    >
      <Inline className="w-full justify-between">
        <p className="text-sm font-normal">{metrics}</p>
        {infoTooltip ? (
          <MetricsInfo
            label={metrics}
            content={infoTooltip}
            placement={infoTooltipPlacement}
          />
        ) : (
          <p className="text-sm font-normal">i</p>
        )}
      </Inline>
      <Inline
        className={cn(
          "items-end",
          supportingValueLayout === "inline"
            ? "w-fit gap-3"
            : "w-full justify-between gap-2",
        )}
      >
        <p className="text-xl font-bold">{metricsValue}</p>
        {supportingValue &&
          (supportingValueClassName ? (
            <Badge
              variant="capsule"
              size="md"
              className={cn("whitespace-nowrap", supportingValueClassName)}
            >
              {supportingValue}
            </Badge>
          ) : (
            <p className="text-xs text-neutral-500">{supportingValue}</p>
          ))}
      </Inline>
    </Stack>
  );
}

export default DataCard;
