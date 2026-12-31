import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
type RadialChartContainerProps = { children: ReactNode; className?: string };
function RadialChartContainer({ children, className }: RadialChartContainerProps) {
  return <div className={cn("flex w-full flex-col items-center gap-4", className)}>{children}</div>;
}
export default RadialChartContainer;
