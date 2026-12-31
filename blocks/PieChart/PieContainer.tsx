import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type PieContainerProps = {
  children: ReactNode;
  className?: string;
};

function PieContainer({ children, className }: PieContainerProps) {
  return <div className={cn("flex w-full flex-col items-center gap-4", className)}>{children}</div>;
}

export default PieContainer;
