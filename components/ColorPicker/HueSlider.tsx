import { clamp, type HSVA } from "./colorUtils";

type HueSliderProps = {
  hsva: HSVA;
  onChange: (hsva: HSVA) => void;
  className?: string;
};

function HueSlider({ hsva, onChange }: HueSliderProps) {
  return (
    <input
      type="range"
      min={0}
      max={360}
      value={hsva.h}
      onChange={(e) =>
        onChange({ ...hsva, h: clamp(Number(e.target.value), 0, 360) })
      }
      className="h-2 w-full cursor-pointer appearance-none rounded-full"
      style={{
        background:
          "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)",
      }}
      aria-label="Hue"
    />
  );
}

export default HueSlider;
