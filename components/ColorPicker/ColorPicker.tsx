import { useState, type ChangeEvent } from "react";
import { cn } from "@/utils/cn";
import ColorPickerArea from "./ColorPickerArea";
import HueSlider from "./HueSlider";
import OpacitySlider from "./OpacitySlider";
import SavedSwatches from "./SavedSwatches";
import {
  hexToHsva,
  hsvaToHex,
  hsvaToHsl,
  hsvaToRgba,
  normalizeHex,
  rgbToHex,
  type HSVA,
} from "./colorUtils";

export type ColorPickerProps = {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
  name?: string;
  disabled?: boolean;
  savedSwatches?: string[];
};

type ColorFormat = "HEX" | "RGB" | "HSB" | "HSL";
const FORMATS: ColorFormat[] = ["HEX", "RGB", "HSB", "HSL"];

function CaretUpDown() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_126_8103)">
        <path
          d="M3.5 9L7 12.5L10.5 9"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke="black"
        />
        <path
          d="M10.5 5L7 1.5L3.5 5"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke="black"
        />
      </g>
      <defs>
        <clipPath id="clip0_126_8103">
          <rect width="14" height="14" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function ColorPicker({
  label = "Color",
  value,
  defaultValue = "#171717",
  onChange,
  className,
  name,
  disabled = false,
  savedSwatches,
}: ColorPickerProps) {
  const initial = hexToHsva(value ?? defaultValue) ?? {
    h: 0,
    s: 0,
    v: 0.09,
    a: 1,
  };
  const [internal, setInternal] = useState<HSVA>(initial);
  const [format, setFormat] = useState<ColorFormat>("HEX");
  const [inputValue, setInputValue] = useState("");
  const [editing, setEditing] = useState(false);
  const [swatches, setSwatches] = useState<string[]>(savedSwatches ?? []);
  const [opacityInput, setOpacityInput] = useState("");
  const [opacityEditing, setOpacityEditing] = useState(false);

  const hsva = (() => {
    if (!value) return internal;
    const d = hexToHsva(value);
    if (!d) return internal;
    if (d.v === 0) return { ...d, h: internal.h, s: internal.s };
    if (d.s === 0) return { ...d, h: internal.h };
    return d;
  })();
  const hex = hsvaToHex({ ...hsva, a: 1 });

  const formatValue = (next: HSVA, fmt: ColorFormat) => {
    if (fmt === "HEX") return hsvaToHex({ ...next, a: 1 }).toUpperCase();
    if (fmt === "RGB") {
      const { r, g, b } = hsvaToRgba(next);
      return `${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}`;
    }
    if (fmt === "HSB")
      return `${Math.round(next.h)}, ${Math.round(next.s * 100)}, ${Math.round(next.v * 100)}`;
    const hsl = hsvaToHsl(next);
    return `${Math.round(hsl.h)}, ${Math.round(hsl.s * 100)}, ${Math.round(hsl.l * 100)}`;
  };

  const parseValue = (text: string, fmt: ColorFormat): HSVA | null => {
    if (fmt === "HEX") {
      const n = normalizeHex(text);
      return n ? { ...(hexToHsva(n) as HSVA), a: hsva.a } : null;
    }
    if (fmt === "RGB") {
      const match = text.match(/(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/);
      if (!match) return null;
      const [r, g, b] = [Number(match[1]), Number(match[2]), Number(match[3])];
      if ([r, g, b].some((n) => n < 0 || n > 255)) return null;
      const parsed = hexToHsva(rgbToHex(`${r},${g},${b},1`) || "#000000");
      return parsed ? { ...parsed, a: hsva.a } : null;
    }
    if (fmt === "HSB") {
      const match = text.match(
        /(\d*\.?\d+)\s*,\s*(\d*\.?\d+)%?\s*,\s*(\d*\.?\d+)%?/,
      );
      if (!match) return null;
      const h = Number(match[1]);
      const sv = Number(match[2]) / 100;
      const v = Number(match[3]) / 100;
      if (h < 0 || h > 360 || sv < 0 || sv > 1 || v < 0 || v > 1) return null;
      return { h, s: sv, v, a: hsva.a };
    }
    const match = text.match(
      /(\d*\.?\d+)\s*,\s*(\d*\.?\d+)%?\s*,\s*(\d*\.?\d+)%?/,
    );
    if (!match) return null;
    const h = Number(match[1]);
    const sl = Number(match[2]) / 100;
    const l = Number(match[3]) / 100;
    if (h < 0 || h > 360 || sl < 0 || sl > 1 || l < 0 || l > 1) return null;
    const v = l + sl * Math.min(l, 1 - l);
    const sv2 = v === 0 ? 0 : 2 * (1 - l / v);
    return { h, s: sv2, v, a: hsva.a };
  };

  const displayValue = editing ? inputValue : formatValue(hsva, format);

  const commitHsva = (next: HSVA) => {
    setInternal(next);
    onChange?.(hsvaToHex(next));
  };

  const handleColorInput = (event: ChangeEvent<HTMLInputElement>) => {
    const next = hexToHsva(event.target.value);
    if (!next) return;
    commitHsva({ ...next, a: hsva.a });
  };

  const toggleFormat = () => {
    const idx = FORMATS.indexOf(format);
    const next = FORMATS[(idx + 1) % FORMATS.length];
    setFormat(next);
    setInputValue(formatValue(hsva, next));
    setEditing(false);
  };

  const commitText = () => {
    const next = parseValue(inputValue, format);
    if (next) {
      commitHsva(next);
      setInputValue(formatValue(next, format));
    } else {
      setInputValue(formatValue(hsva, format));
    }
    setEditing(false);
  };

  const addSwatch = () => {
    const next = hsvaToHex(hsva);
    setSwatches((prev) =>
      prev.some((c) => c.toLowerCase() === next.toLowerCase())
        ? prev
        : [next, ...prev].slice(0, 12),
    );
  };

  const removeSwatch = (color: string) => {
    setSwatches((prev) =>
      prev.filter((c) => c.toLowerCase() !== color.toLowerCase()),
    );
  };

  const selectSwatch = (color: string) => {
    const next = hexToHsva(color);
    if (!next) return;
    commitHsva(next);
    setInputValue(formatValue(next, format));
    setEditing(false);
  };

  return (
    <div
      className={cn(
        "flex w-72 flex-col gap-4 rounded-md border border-neutral-200 bg-white p-4",
        className,
      )}
    >
      <ColorPickerArea hsva={hsva} onChange={commitHsva} />

      <HueSlider hsva={hsva} onChange={commitHsva} />
      <OpacitySlider hsva={hsva} onChange={commitHsva} />

      <div className="flex items-start">
        <div className="relative">
          <input
            type="color"
            name={name}
            value={hex}
            onChange={handleColorInput}
            disabled={disabled}
            aria-label={label}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          />
        </div>

        <div className="flex h-fit min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            onClick={toggleFormat}
            disabled={disabled}
            aria-label="Switch color format"
            className="shrink-0 text-xs font-medium text-neutral-900 flex flex-row items-center gap-3 h-8 px-3 rounded-md bg-neutral-100 hover:text-neutral-800 disabled:cursor-not-allowed"
          >
            {format}
            <CaretUpDown />
          </button>
          <input
            type="text"
            value={displayValue}
            onChange={(event) => setInputValue(event.target.value)}
            onFocus={() => {
              setEditing(true);
              setInputValue(formatValue(hsva, format));
            }}
            onBlur={commitText}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
            disabled={disabled}
            placeholder={
              format === "HEX"
                ? "#171717"
                : format === "RGB"
                  ? "23, 23, 23"
                  : format === "HSB"
                    ? "0, 0, 9"
                    : "0, 0, 9"
            }
            className="h-8 rounded-md px-3 w-full bg-neutral-100 min-w-0 text-sm text-neutral-900 outline-none disabled:cursor-not-allowed"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="shrink-0 text-xs text-neutral-600">Opacity</span>
        <input
          type="text"
          inputMode="numeric"
          value={opacityEditing ? opacityInput : `${Math.round(hsva.a * 100)}%`}
          onFocus={() => {
            setOpacityEditing(true);
            setOpacityInput(`${Math.round(hsva.a * 100)}%`);
          }}
          onChange={(event) => {
            const next = event.target.value;
            setOpacityInput(next);
            const raw = next.replace(/%/g, "").trim();
            if (raw === "") {
              commitHsva({ ...hsva, a: 0 });
              return;
            }
            const n = Number(raw);
            if (Number.isNaN(n)) return;
            commitHsva({ ...hsva, a: Math.min(100, Math.max(0, n)) / 100 });
          }}
          onBlur={() => {
            setOpacityEditing(false);
            setOpacityInput(`${Math.round(hsva.a * 100)}%`);
          }}
          disabled={disabled}
          className="h-8 w-full min-w-0 rounded border border-neutral-200 bg-white px-2 text-sm text-neutral-900 outline-none"
        />
      </div>

      {savedSwatches !== undefined && (
        <SavedSwatches
          swatches={swatches}
          current={hex}
          onSelect={selectSwatch}
          onAdd={addSwatch}
          onRemove={removeSwatch}
        />
      )}
    </div>
  );
}

export default ColorPicker;
