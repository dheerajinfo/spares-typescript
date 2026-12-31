import { useEffect, useRef, type MouseEvent } from "react";
import { cn } from "@/utils/cn";
import { clamp, hsvaToHex, type HSVA } from "./colorUtils";

type ColorPickerAreaProps = {
  hsva: HSVA;
  onChange: (hsva: HSVA) => void;
  className?: string;
};

function ColorPickerArea({ hsva, onChange, className }: ColorPickerAreaProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const hsvaRef = useRef(hsva);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    hsvaRef.current = hsva;
  }, [hsva]);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const updateFromEvent = (clientX: number, clientY: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const s = clamp((clientX - rect.left) / rect.width, 0, 1);
    const v = clamp(1 - (clientY - rect.top) / rect.height, 0, 1);
    onChangeRef.current({ ...hsvaRef.current, s, v });
  };

  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    updateFromEvent(event.clientX, event.clientY);
    const onMove = (e: globalThis.MouseEvent) =>
      updateFromEvent(e.clientX, e.clientY);
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const hueColor = hsvaToHex({ h: hsva.h, s: 1, v: 1, a: 1 });

  return (
    <div
      ref={ref}
      className={cn(
        "relative h-40 w-full aspect-square cursor-crosshair overflow-hidden rounded border border-neutral-200",
        className,
      )}
      style={{ backgroundColor: hueColor }}
      onMouseDown={handleMouseDown}
      role="presentation"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff,transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,#000,transparent)]" />
      <span
        className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.2)]"
        style={{ left: `${hsva.s * 100}%`, top: `${(1 - hsva.v) * 100}%` }}
      />
    </div>
  );
}

export default ColorPickerArea;
