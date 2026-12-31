import { createContext, useContext } from "react";

export type SliderContextValue = {
  min: number;
  max: number;
  step: number;
  value: number;
  percent: number;
  disabled: boolean;
};

const SliderContext = createContext<SliderContextValue | null>(null);

export function useSliderContext() {
  const ctx = useContext(SliderContext);
  if (!ctx) throw new Error("Slider components must be used within <Slider />");
  return ctx;
}

export default SliderContext;
