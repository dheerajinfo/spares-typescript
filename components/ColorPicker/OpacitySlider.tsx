import { clamp, hsvaToHex, type HSVA } from "./colorUtils";

type OpacitySliderProps = {
  hsva: HSVA;
  onChange: (hsva: HSVA) => void;
  className?: string;
};

function OpacitySlider({ hsva, onChange }: OpacitySliderProps) {
  const color = hsvaToHex({ ...hsva, a: 1 });
  return (
    <input
      type="range"
      min={0}
      max={100}
      value={Math.round(hsva.a * 100)}
      onChange={(e) =>
        onChange({ ...hsva, a: clamp(Number(e.target.value), 0, 100) / 100 })
      }
      className="h-2 w-full cursor-pointer appearance-none rounded-full border border-neutral-200"
      style={{
        background: `linear-gradient(to right, rgba(0,0,0,0), ${color}), linear-gradient(45deg,#d4d4d4 25%,transparent 25%,transparent 75%,#d4d4d4 75%,#d4d4d4), linear-gradient(45deg,#d4d4d4 25%,transparent 25%,transparent 75%,#d4d4d4 75%,#d4d4d4)`,
        backgroundSize: "100% 100%, 10px 10px, 10px 10px",
        backgroundPosition: "0 0, 0 0, 5px 5px",
      }}
      aria-label="Opacity"
    />
  );
}

export default OpacitySlider;
